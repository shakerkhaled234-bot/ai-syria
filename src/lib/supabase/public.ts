import "server-only";
import { createClient } from "@supabase/supabase-js";
import { supabasePublishableKey, supabaseUrl } from "@/lib/env";

// عميل «زائر»: ما بيقرأ كوكيز ولا بيعرف مين المستخدم.
// منستخدمه للبيانات العامة (التصنيفات والبرومتات) جوّا دوال "use cache"،
// لأن الدالة المخزّنة ما مسموحلها تقرأ الكوكيز، والنتيجة وحدة لكل الناس.
export function createPublicClient() {
  return createClient(supabaseUrl(), supabasePublishableKey(), {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
