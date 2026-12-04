import { z } from "zod";

// ── مدخلات المستخدم ──
// نفس الحدود يلي بقاعدة البيانات (check بجدول lab_requests)
export const labInputSchema = z.object({
  input: z.string().trim().min(10).max(4000),
  locale: z.enum(["ar", "en"]),
});

// ── رد الـ AI ──
// ما منثق بأي شي راجع من الـ AI قبل ما نفحصه: ممكن يرجع رقم عشري، أو نص زيادة، أو حقل ناقص.
export const improveResultSchema = z.object({
  score: z.coerce
    .number()
    .transform((n) => Math.min(10, Math.max(1, Math.round(n)))),
  improved: z.string().trim().min(10).max(8000),
  changes: z.array(z.string().trim().min(1).max(500)).min(1).max(8),
});

export type ImproveResult = z.infer<typeof improveResultSchema>;
