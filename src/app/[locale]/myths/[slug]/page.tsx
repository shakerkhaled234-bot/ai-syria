import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { asLocale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/seo";
import { loadMyth, mythSlugs } from "@/content/myths";

export function generateStaticParams() {
  return mythSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/myths/[slug]">) {
  const { locale: raw, slug } = await params;
  const locale = asLocale(raw);
  const myth = await loadMyth(slug, locale);
  if (!myth) return {};
  return {
    ...pageMetadata({ locale, path: `/myths/${slug}`, title: myth.meta.title, description: myth.meta.description }),
    openGraph: { type: "article" },
  };
}

export default async function MythPage({ params }: PageProps<"/[locale]/myths/[slug]">) {
  const { locale: raw, slug } = await params;
  const locale = asLocale(raw);
  setRequestLocale(locale);

  const myth = await loadMyth(slug, locale);
  if (!myth) notFound();
  const { default: Content, meta } = myth;
  const t = await getTranslations("Myths");

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <Link href="/myths" className="text-sm text-muted hover:text-foreground">
        <span aria-hidden="true" className="inline-block rtl:rotate-180">←</span> {t("back")}
      </Link>

      <header className="mt-6 mb-8 flex flex-col gap-4">
        <h1 className="text-3xl font-bold leading-tight md:text-4xl">{meta.title}</h1>
        <p className="text-sm text-muted">{t("minutes", { count: meta.minutes })}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-border border-s-4 border-s-amber-500 bg-surface p-4">
            <p className="mb-1 text-xs font-bold text-amber-500">{t("mythLabel")}</p>
            <p>{meta.myth}</p>
          </div>
          <div className="rounded-xl border border-border border-s-4 border-s-primary bg-surface p-4">
            <p className="mb-1 text-xs font-bold text-primary">{t("factLabel")}</p>
            <p>{meta.fact}</p>
          </div>
        </div>
      </header>

      <div className="text-foreground/90">
        <Content />
      </div>
    </article>
  );
}
