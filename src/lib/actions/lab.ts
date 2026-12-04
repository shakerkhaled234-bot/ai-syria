"use server";

import { getCurrentUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { improvePrompt } from "@/lib/ai";
import { labInputSchema } from "@/lib/ai/schema";

export type LabErrorCode = "invalid" | "auth" | "user_limit" | "global_limit" | "ai_unavailable" | "unknown";

export type LabState =
  | { status: "idle"; remaining: number | null }
  | { status: "error"; error: LabErrorCode; remaining: number | null; input: string }
  | {
      status: "success";
      remaining: number | null;
      input: string;
      result: { score: number; improved: string; changes: string[] };
    };

// خطوات طلب المختبر:
// 1. نفحص المدخلات (Zod) ونتأكد مين المستخدم.
// 2. «نحجز» مكان من الحد اليومي بقاعدة البيانات (دالة ذرية، شوف 0001_init.sql).
// 3. نستدعي الـ AI (Gemini، وإذا فشل Groq).
// 4. نسجّل النتيجة. إذا فشل الـ AI، منعلّم الطلب «فاشل» فما بينحسب على المستخدم.
export async function improvePromptAction(_prev: LabState, formData: FormData): Promise<LabState> {
  const raw = { input: String(formData.get("input") ?? ""), locale: String(formData.get("locale")) };
  const parsed = labInputSchema.safeParse(raw);
  if (!parsed.success) return { status: "error", error: "invalid", remaining: null, input: raw.input };
  const { input, locale } = parsed.data;

  const user = await getCurrentUser();
  if (!user) return { status: "error", error: "auth", remaining: null, input };

  const admin = createAdminClient();

  const { data: claim, error: claimError } = await admin
    .rpc("claim_lab_slot", { p_user_id: user.id, p_input: input, p_locale: locale })
    .single<{ request_id: string | null; reason: "user_limit" | "global_limit" | null }>();

  if (claimError || !claim) {
    console.error("[lab] claim failed", claimError?.message);
    return { status: "error", error: "unknown", remaining: null, input };
  }
  if (!claim.request_id) {
    return {
      status: "error",
      error: claim.reason ?? "unknown",
      remaining: claim.reason === "user_limit" ? 0 : await remainingToday(),
      input,
    };
  }

  try {
    const result = await improvePrompt(input, locale);
    await admin.rpc("complete_lab_request", {
      p_request_id: claim.request_id,
      p_score: result.score,
      p_improved: result.improved,
      p_changes: result.changes,
      p_provider: result.provider,
    });
    return {
      status: "success",
      remaining: await remainingToday(),
      input,
      result: { score: result.score, improved: result.improved, changes: result.changes },
    };
  } catch (err) {
    console.error("[lab]", err instanceof Error ? err.message : err);
    await admin.rpc("fail_lab_request", { p_request_id: claim.request_id });
    return { status: "error", error: "ai_unavailable", remaining: await remainingToday(), input };
  }
}

// كم محاولة باقية (بصلاحيات المستخدم نفسه، والدالة بتعدّ صفوفه هو بس)
export async function remainingToday(): Promise<number | null> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("lab_remaining_today");
  return error ? null : (data as number);
}
