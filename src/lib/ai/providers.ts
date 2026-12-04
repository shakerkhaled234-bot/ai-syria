import "server-only";

// كل مزود عبارة عن دالة بتاخد (تعليمات النظام + رسالة المستخدم) وبترجع نص JSON.
// منستخدم fetch مباشرة بدل مكتبات المزودين: كود أقل، وبنفهم شو عم يصير بالضبط.

export type Provider = {
  name: "gemini" | "groq";
  isConfigured: () => boolean;
  generate: (system: string, user: string) => Promise<string>;
};

const TIMEOUT_MS = 25_000;

export class ProviderError extends Error {
  constructor(
    public provider: string,
    public status: number | null,
    message: string,
  ) {
    super(`[${provider}] ${status ?? "network"}: ${message}`);
  }
}

// ── Google Gemini ──
export const gemini: Provider = {
  name: "gemini",
  isConfigured: () => Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_MODEL),
  async generate(system, user) {
    const model = process.env.GEMINI_MODEL!;
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // المفتاح بالهيدر مو بالرابط، مشان ما يطلع بسجلات السيرفرات
          "x-goog-api-key": process.env.GEMINI_API_KEY!,
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: [{ role: "user", parts: [{ text: user }] }],
          generationConfig: { responseMimeType: "application/json", temperature: 0.4 },
        }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      },
    );
    if (!res.ok) throw new ProviderError("gemini", res.status, await res.text());
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts
      ?.map((p: { text?: string }) => p.text ?? "")
      .join("");
    if (!text) throw new ProviderError("gemini", res.status, "empty response");
    return text;
  },
};

// ── Groq (واجهته متوافقة مع OpenAI) ──
export const groq: Provider = {
  name: "groq",
  isConfigured: () => Boolean(process.env.GROQ_API_KEY && process.env.GROQ_MODEL),
  async generate(system, user) {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL,
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
        response_format: { type: "json_object" },
        temperature: 0.4,
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) throw new ProviderError("groq", res.status, await res.text());
    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content;
    if (!text) throw new ProviderError("groq", res.status, "empty response");
    return text;
  },
};
