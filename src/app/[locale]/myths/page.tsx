import { getTranslations, setRequestLocale } from "next-intl/server";
import { asLocale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/seo";
import { getMythList } from "@/content/myths";

export async function generateMetadata({ params }: PageProps<"/[locale]/myths">) {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "Myths" });
  return pageMetadata({ locale, path: "/myths", title: t("title"), description: t("subtitle") });
}

export default async function MythsPage({ params }: PageProps<"/[locale]/myths">) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  const [t, myths] = await Promise.all([getTranslations("Myths"), getMythList(locale)]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <header className="mb-10 max-w-2xl">
        <h1 className="mb-3 text-3xl font-bold md:text-4xl">{t("title")}</h1>
        <p className="text-muted">{t("subtitle")}</p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        {myths.map(({ slug, meta }) => (
          <Link
            key={slug}
            href={`/myths/${slug}`}
            className="group flex flex-col gap-4 rounded-xl border border-border bg-surface p-6 transition-colors hover:border-primary"
          >
            <h2 className="text-xl font-bold group-hover:text-primary">{meta.title}</h2>
            <div className="flex flex-col gap-3 text-sm">
              <p className="border-s-4 border-s-amber-500 ps-3">
                <span className="block text-xs font-bold text-amber-500">{t("mythLabel")}</span>
                {meta.myth}
              </p>
              <p className="border-s-4 border-s-primary ps-3">
                <span className="block text-xs font-bold text-primary">{t("factLabel")}</span>
                {meta.fact}
              </p>
            </div>
            <div className="mt-auto flex items-center justify-between text-sm text-muted">
              <span>{t("minutes", { count: meta.minutes })}</span>
              <span className="text-primary">{t("readMore")}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
