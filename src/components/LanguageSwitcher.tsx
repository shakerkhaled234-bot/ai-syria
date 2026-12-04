"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

// بيبدّل اللغة وبيضل بنفس الصفحة: /ar/prompts ⇄ /en/prompts
export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname(); // المسار بدون اللغة، مثلاً "/prompts"
  const router = useRouter();
  const t = useTranslations("Nav");

  const nextLocale = locale === "ar" ? "en" : "ar";

  return (
    <button
      type="button"
      onClick={() => router.replace(pathname, { locale: nextLocale })}
      lang={nextLocale}
      aria-label={t("language")}
      className="h-9 rounded-lg border border-border px-2.5 text-sm text-muted transition-colors hover:text-foreground sm:px-3"
    >
      {/* على الموبايل منعرض اسم مختصر مشان ما يزحم الهيدر */}
      <span className="sm:hidden" aria-hidden="true">{t("languageShort")}</span>
      <span className="hidden sm:inline" aria-hidden="true">{t("language")}</span>
    </button>
  );
}
