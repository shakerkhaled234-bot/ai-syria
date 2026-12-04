import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { Link } from "@/i18n/navigation";

export default function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("Home");

  const features = [
    { title: t("f1Title"), text: t("f1Text"), icon: "📚" },
    { title: t("f2Title"), text: t("f2Text"), icon: "🧪" },
    { title: t("f3Title"), text: t("f3Text"), icon: "🔍" },
  ];

  return (
    <>
      {/* القسم الأول (Hero) */}
      <section className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 py-20 text-center md:py-28">
        <span className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-secondary">
          {t("badge")}
        </span>
        <h1 className="text-4xl font-bold leading-tight md:text-6xl">{t("title")}</h1>
        <p className="max-w-2xl text-lg text-muted">{t("subtitle")}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/prompts"
            className="rounded-lg bg-primary px-5 py-3 font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            {t("ctaPrimary")}
          </Link>
          <Link
            href="/lab"
            className="rounded-lg border border-border px-5 py-3 font-medium transition-colors hover:bg-surface"
          >
            {t("ctaSecondary")}
          </Link>
        </div>
      </section>

      {/* الميزات */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="mb-6 text-2xl font-bold">{t("featuresTitle")}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {features.map((f) => (
            <article key={f.title} className="rounded-xl border border-border bg-surface p-6">
              <div className="mb-3 text-2xl" aria-hidden="true">
                {f.icon}
              </div>
              <h3 className="mb-2 font-bold">{f.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* خرافة ولا حقيقة: border-s يعني الحد من جهة "البداية"، يمين بالعربي ويسار بالإنكليزي */}
      <section className="mx-auto max-w-6xl px-4 pb-24">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-border border-s-4 border-s-amber-500 bg-surface p-6">
            <p className="mb-2 text-xs font-bold uppercase text-amber-500">{t("mythLabel")}</p>
            <p className="text-lg">{t("mythText")}</p>
          </div>
          <div className="rounded-xl border border-border border-s-4 border-s-primary bg-surface p-6">
            <p className="mb-2 text-xs font-bold uppercase text-primary">{t("factLabel")}</p>
            <p className="text-lg">{t("factText")}</p>
          </div>
        </div>
      </section>
    </>
  );
}
