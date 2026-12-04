"use server";

import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

const inputSchema = z.object({ promptId: z.uuid(), favorite: z.boolean() });

// Server Action: بتشتغل على السيرفر، والمتصفح بيستدعيها كأنها دالة عادية.
// ⚠️ أي حدا بيقدر يستدعيها مباشرة، فمنتحقق من كل شي هون (المستخدم والمدخلات)
// وما منعتمد إنه الزر مخفي بالواجهة.
// وحتى لو حدا بعت promptId لمستخدم تاني، RLS بقاعدة البيانات بترفض.
export async function setFavorite(promptId: string, favorite: boolean): Promise<{ ok: boolean }> {
  const parsed = inputSchema.safeParse({ promptId, favorite });
  if (!parsed.success) return { ok: false };

  const user = await getCurrentUser();
  if (!user) return { ok: false };

  const supabase = await createClient();
  const { error } = favorite
    ? await supabase
        .from("favorites")
        .upsert({ user_id: user.id, prompt_id: promptId }, { ignoreDuplicates: true })
    : await supabase.from("favorites").delete().eq("user_id", user.id).eq("prompt_id", promptId);

  if (error) console.error("[favorites]", error.message);
  return { ok: !error };
}
