import type { NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { routing } from "./i18n/routing";

// بـ Next.js 16 صار اسم الملف proxy.ts بدل middleware.ts
const handleI18nRouting = createMiddleware(routing);

// الـ proxy بيعمل شغلتين مع كل طلب صفحة:
// 1. Supabase: بيجدد جلسة المستخدم إذا التوكن قرّب يخلص (وبيكتب الكوكيز الجديدة).
// 2. next-intl: بيحوّل "/" لـ "/ar" أو "/en".
//
// الترتيب مهم: منجدد الجلسة أول، ومنحط الكوكيز الجديدة على الطلب نفسه،
// وبعدين next-intl بينسخ هيدرات الطلب (مع الكوكيز الجديدة) ويمررها للصفحة.
// هيك الصفحة بتشوف التوكن الجديد، وما بتحاول تجدده مرة تانية
// (توكن التجديد بـ Supabase بينستخدم مرة وحدة بس).
export default async function proxy(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  const pending: { name: string; value: string; options: CookieOptions }[] = [];
  let cacheHeaders: Record<string, string> = {};

  if (url && key) {
    const supabase = createServerClient(url, key, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          pending.push(...cookiesToSet);
          cacheHeaders = headers;
        },
      },
    });
    // لا تحط أي كود بين createServerClient و getClaims
    await supabase.auth.getClaims();
  }

  const response = handleI18nRouting(request);

  pending.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
  // بيمنع أي CDN يخزّن صفحة فيها كوكيز جلسة مستخدم
  Object.entries(cacheHeaders).forEach(([k, v]) => response.headers.set(k, v));

  return response;
}

export const config = {
  // كل المسارات ما عدا api وملفات Next الداخلية والملفات العادية (فيها نقطة متل .png)
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
