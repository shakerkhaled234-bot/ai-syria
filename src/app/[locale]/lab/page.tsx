import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { asLocale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/seo";
import { getCurrentUser } from "@/lib/auth";
import { remainingToday } from "@/lib/actions/lab";
import { LabForm } from "@/components/lab/LabForm";

export async function generateMetadata({ params }: PageProps<"/[locale]/lab">) {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "Lab" });
  return pageMetadata({ locale, path: "/lab", title: t("title"), description: t("subtitle") });
}

export default async function LabPage({ params }: PageProps<"/[locale]/lab">) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations("Lab");

  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
      <div className="flex flex-col gap-8">
        <header className="max-w-2xl">
          <h1 className="mb-3 text-3xl font-bold md:text-4xl">{t("title")}</h1>
          <p className="text-muted">{t("subtitle")}</p>
        </header>

        {/* العنوان والنصائح ثابتين؛ يلي بيعتمد على المستخدم بيوصل لحاله */}
        <Suspense fallback={<div className="h-64 animate-pulse rounded-xl bg-surface" />}>
          <LabGate />
        </Suspense>
      </div>

      <aside className="h-fit rounded-xl border border-border bg-surface p-5 lg:sticky lg:top-24">
        <h2 className="mb-3 font-bold">{t("tipsTitle")}</h2>
        <ul className="flex flex-col gap-2 text-sm text-muted">
          {(["tip1", "tip2", "tip3", "tip4"] as const).map((k) => (
            <li key={k} className="flex gap-2">
              <span aria-hidden="true" className="text-primary">✓</span>
              {t(k)}
            </li>
          ))}
        </ul>
      </aside>
    </section>
  );
}

async function LabGate() {
  const user = await getCurrentUser();

  if (!user) {
    const t = await getTranslations("Lab");
    return (
      <div className="flex flex-col items-start gap-3 rounded-xl border border-border bg-surface p-6">
        <h2 className="text-xl font-bold">{t("loginTitle")}</h2>
        <p className="text-muted">{t("loginText")}</p>
        <Link
          href="/login?next=/lab"
          className="rounded-lg bg-primary px-5 py-2.5 font-medium text-primary-foreground hover:opacity-90"
        >
          {t("loginCta")}
        </Link>
      </div>
    );
  }

  return <LabForm initialRemaining={await remainingToday()} />;
}
