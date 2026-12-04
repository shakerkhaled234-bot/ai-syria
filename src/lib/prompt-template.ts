// تعبئة متغيرات البرومت: {{key}} ← القيمة
// دالة «نقية» (ما إلها علاقة بسيرفر أو متصفح)، فبتنستخدم بالمكانين.

export function fillTemplate(
  body: string,
  values: Record<string, string>,
  { keepEmpty = true }: { keepEmpty?: boolean } = {},
) {
  return body.replace(/\{\{(\w+)\}\}/g, (match, key: string) => {
    const value = values[key]?.trim();
    if (value) return value;
    return keepEmpty ? match : "";
  });
}

// يقسّم النص لقطع: نص عادي أو متغير، مشان نلوّن المتغيرات بالعرض
export function splitTemplate(body: string): { type: "text" | "var"; value: string }[] {
  const parts: { type: "text" | "var"; value: string }[] = [];
  const re = /\{\{(\w+)\}\}/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(body))) {
    if (m.index > last) parts.push({ type: "text", value: body.slice(last, m.index) });
    parts.push({ type: "var", value: m[1] });
    last = m.index + m[0].length;
  }
  if (last < body.length) parts.push({ type: "text", value: body.slice(last) });
  return parts;
}
