import type { ComponentType } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { asLocale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">) {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "Privacy" });
  const description = t("title");
  return pageMetadata({ locale, path: "/privacy", title: t("title"), description });
}

export default async function PrivacyPage({ params }: PageProps<"/[locale]/privacy">) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations("Privacy");
  const { default: Content } = (await import(`@/content/pages/privacy.${locale}.mdx`)) as {
    default: ComponentType;
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold md:text-4xl">{t("title")}</h1>
      <div className="text-foreground/90">
        <Content />
      </div>
    </article>
  );
}
