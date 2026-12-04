import "server-only";
import type { Locale } from "@/i18n/routing";
import { gemini, groq, type Provider } from "./providers";
import { improveResultSchema, type ImproveResult } from "./schema";
import { buildSystemPrompt, buildUserMessage } from "./system-prompt";

// ── طبقة التجريد ──
// باقي الموقع بيعرف دالة وحدة: improvePrompt(). ما بيعرف مين المزود ولا كيف منحكي معه.
// إذا بكرا بدنا نضيف مزود تالت أو نبدّل الترتيب، منغيّر هالملف بس.

const PROVIDERS: Provider[] = [gemini, groq]; // الترتيب = الأولوية

export class AIUnavailableError extends Error {
  constructor(public causes: string[]) {
    super(`All AI providers failed:\n${causes.join("\n")}`);
  }
}

export async function improvePrompt(
  input: string,
  locale: Locale,
): Promise<ImproveResult & { provider: Provider["name"] }> {
  const system = buildSystemPrompt(locale);
  const user = buildUserMessage(input);
  const causes: string[] = [];

  for (const provider of PROVIDERS.filter((p) => p.isConfigured())) {
    try {
      const raw = await provider.generate(system, user);
      const parsed = improveResultSchema.parse(JSON.parse(stripCodeFence(raw)));
      return { ...parsed, provider: provider.name };
    } catch (err) {
      // أي فشل (حد المزود 429، أو انقطاع، أو JSON خربان) ← منجرب المزود يلي بعده
      const message = err instanceof Error ? err.message : String(err);
      causes.push(`${provider.name}: ${message.slice(0, 300)}`);
      console.error(`[ai] ${provider.name} failed, trying next provider`, message.slice(0, 300));
    }
  }

  if (causes.length === 0) causes.push("No AI provider is configured (check .env.local)");
  throw new AIUnavailableError(causes);
}

// بعض النماذج بتلف الـ JSON بـ ```json ... ``` حتى لو طلبنا لأ
function stripCodeFence(text: string) {
  return text.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
}
