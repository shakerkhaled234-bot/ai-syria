import "server-only";
import { createClient } from "@supabase/supabase-js";
import { supabaseUrl } from "@/lib/env";

// ⚠️ عميل بالمفتاح السري: بيتجاوز RLS.
// "server-only" فوق بيخلي الـ build يفشل إذا حدا استورد هالملف من كومبوننت متصفح.
// منستخدمه بس لدوال حدود المختبر (claim / complete / fail).
export function createAdminClient() {
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!key) throw new Error("Missing environment variable: SUPABASE_SECRET_KEY");

  return createClient(supabaseUrl(), key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
