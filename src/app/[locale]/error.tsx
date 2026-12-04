"use client";

import { useTranslations } from "next-intl";

// بتظهر إذا صار خطأ غير متوقع بأي صفحة (مثلاً Supabase ما ردّ)
// لازم تكون Client Component لأنها بتعرض زر «جرّب كمان مرة» بيعيد المحاولة بالمتصفح
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("Error");
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center">
      <h1 className="text-2xl font-bold">{t("title")}</h1>
      <p className="text-muted">{t("text")}</p>
      <button
        type="button"
        onClick={reset}
        className="rounded-lg bg-primary px-5 py-2.5 font-medium text-primary-foreground hover:opacity-90"
      >
        {t("retry")}
      </button>
    </section>
  );
}
