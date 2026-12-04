import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { routing } from "@/i18n/routing";

// هون بيرجع المستخدم بعد ما يسجّل بـ Google، أو بعد ما يكبس رابط تأكيد الإيميل.
// Supabase بيبعت ?code=...، ومنحنا منبدّله بجلسة حقيقية (كوكيز).
// (اسمه «PKCE flow»: الكود لحاله ما بيفيد إذا انسرق، لأنه بيحتاج كوكي سري انحفظ بنفس المتصفح.)
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get("code");
  const rawNext = searchParams.get("next") ?? "";
  const fallbackLocale = routing.defaultLocale;

  // نفس فحص الـ open redirect: مسار داخلي بس
  const next =
    rawNext.startsWith("/") && !rawNext.startsWith("//") && !rawNext.includes("\\")
      ? rawNext
      : `/${fallbackLocale}/account`;

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
    console.error("[auth/callback]", error.message);
  }

  const locale = routing.locales.find((l) => next.startsWith(`/${l}`)) ?? fallbackLocale;
  return NextResponse.redirect(`${origin}/${locale}/login?error=callback`);
}
