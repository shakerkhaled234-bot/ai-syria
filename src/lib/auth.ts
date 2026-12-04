import "server-only";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";

export type CurrentUser = { id: string; email: string | null };

// «طبقة الوصول للبيانات» للمستخدم: المكان الوحيد يلي منسأل فيه «مين فاتح الموقع؟»
// getClaims() بتتحقق من توقيع التوكن، فما منثق بالكوكي لحالها (عكس getSession).
// ⚠️ بتقرأ الكوكيز، فأي كومبوننت بيستدعيها لازم يكون جوّا <Suspense>.
export async function getCurrentUser(): Promise<CurrentUser | null> {
  if (!isSupabaseConfigured()) return null;
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims?.sub) return null;
  return {
    id: data.claims.sub,
    email: typeof data.claims.email === "string" ? data.claims.email : null,
  };
}
