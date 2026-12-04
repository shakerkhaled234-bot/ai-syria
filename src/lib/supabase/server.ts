import "server-only";
import { cookies } from "next/headers";
import { io } from "next/cache";
import { createServerClient } from "@supabase/ssr";
import { supabasePublishableKey, supabaseUrl } from "@/lib/env";

// عميل Supabase بيعرف مين المستخدم (عن طريق الكوكيز).
// للـ Server Components والـ Server Actions والـ Route Handlers.
// كل طلب إله عميل جديد: ما منشارك عميل بين مستخدمين أبداً.
export async function createClient() {
  // مكتبة Supabase بتقرأ الوقت (Date.now) لتعرف إذا التوكن خلص.
  // io() بيخبّر Next إنه هالجزء لازم ينحسب وقت الطلب، مو وقت بناء الصفحة الثابتة.
  await io();
  const cookieStore = await cookies();

  return createServerClient(supabaseUrl(), supabasePublishableKey(), {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Server Components ما بيقدروا يكتبوا كوكيز. عادي: الـ proxy بيجدد الجلسة قبلهن.
        }
      },
    },
  });
}
