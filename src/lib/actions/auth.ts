"use server";

import { redirect as nextRedirect } from "next/navigation";
import { z } from "zod";
import { redirect } from "@/i18n/navigation";
import { asLocale } from "@/i18n/routing";
import { createClient } from "@/lib/supabase/server";
import { siteUrl } from "@/lib/env";

export type AuthState = { status: "idle" | "error" | "check_email"; error?: AuthError };
export type AuthError =
  | "invalid_input"
  | "invalid_credentials"
  | "email_not_confirmed"
  | "user_exists"
  | "rate_limit"
  | "generic";

const credentialsSchema = z.object({
  email: z.email().trim().max(254),
  password: z.string().min(8).max(72),
});

// «وين يرجع بعد الدخول»: لازم يكون مسار داخلي بالموقع.
// بدون هالفحص، حدا بيقدر يبعت رابط ?next=https://موقع-مزيف.com (open redirect).
export async function safeNext(value: FormDataEntryValue | string | null): Promise<string> {
  const next = typeof value === "string" ? value : "";
  return next.startsWith("/") && !next.startsWith("//") && !next.includes("\\") ? next : "/account";
}

// نحوّل أخطاء Supabase لأكواد عنا، والواجهة بتترجمها
function mapError(code: string | undefined, status: number | undefined): AuthError {
  if (code === "invalid_credentials") return "invalid_credentials";
  if (code === "email_not_confirmed") return "email_not_confirmed";
  if (code === "user_already_exists" || code === "email_exists") return "user_exists";
  if (code === "weak_password" || code === "validation_failed") return "invalid_input";
  if (status === 429 || code?.includes("rate_limit")) return "rate_limit";
  return "generic";
}

export async function signIn(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const locale = asLocale(String(formData.get("locale")));
  const parsed = credentialsSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { status: "error", error: "invalid_input" };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return { status: "error", error: mapError(error.code, error.status) };

  // redirect «بيرمي» استثناء بيوقف الدالة، فما في return بعدها
  redirect({ href: await safeNext(formData.get("next")), locale });
  return { status: "idle" };
}

export async function signUp(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const locale = asLocale(String(formData.get("locale")));
  const parsed = credentialsSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { status: "error", error: "invalid_input" };

  const next = await safeNext(formData.get("next"));
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    ...parsed.data,
    options: {
      // رابط التأكيد بالإيميل بيرجع لهون
      emailRedirectTo: `${siteUrl()}/api/auth/callback?next=${encodeURIComponent(`/${locale}${next}`)}`,
    },
  });
  if (error) return { status: "error", error: mapError(error.code, error.status) };

  // إذا «تأكيد الإيميل» مطفي بإعدادات Supabase، المستخدم بيدخل فوراً
  if (data.session) {
    redirect({ href: next, locale });
  }
  return { status: "check_email" };
}

export async function signInWithGoogle(formData: FormData) {
  const locale = asLocale(String(formData.get("locale")));
  const next = await safeNext(formData.get("next"));
  const supabase = await createClient();

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${siteUrl()}/api/auth/callback?next=${encodeURIComponent(`/${locale}${next}`)}`,
    },
  });

  if (error || !data.url) {
    redirect({ href: "/login?error=callback", locale });
    return;
  }
  // رابط خارجي (صفحة Google)، فمنستخدم redirect تبع Next مو تبع next-intl
  nextRedirect(data.url);
}

export async function signOut(formData: FormData) {
  const locale = asLocale(String(formData.get("locale")));
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect({ href: "/", locale });
}
