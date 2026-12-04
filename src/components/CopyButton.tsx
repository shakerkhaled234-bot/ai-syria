"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

// زر نسخ بيرجع لحالته بعد ثانيتين
export function CopyButton({ text, className = "" }: { text: string; className?: string }) {
  const t = useTranslations("Common");
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // المتصفح رفض (مثلاً الصفحة مو على https). ما منعمل شي.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className={`rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 ${className}`}
    >
      {copied ? t("copied") : t("copy")}
    </button>
  );
}
