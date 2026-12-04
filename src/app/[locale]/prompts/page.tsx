import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { asLocale } from "@/i18n/routing";
import { getCategories, getPromptSummaries } from "@/lib/data/prompts";
import { pageMetadata } from "@/lib/seo";
import { PromptGrid } from "@/components/prompts/PromptCard";
import { PromptLibrary } from "@/components/prompts/PromptLibrary";

export async function generateMetadata({ params }: PageProps<"/[locale]/prompts">) {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "Prompts" });
  return pageMetadata({ locale, path: "/prompts", title: t("title"), description: t("subtitle") });
}

export default async function PromptsPage({ params }: PageProps<"/[locale]/prompts">) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);

  const [t, prompts, categories] = await Promise.all([
    getTranslations("Prompts"),
    getPromptSummaries(locale),
    getCategories(locale),
  ]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <header className="mb-8 max-w-2xl">
        <h1 className="mb-3 text-3xl font-bold md:text-4xl">{t("title")}</h1>
        <p className="text-muted">{t("subtitle")}</p>
      </header>

      {/*
        PromptLibrary بيقرأ ?q و ?category من الرابط (useSearchParams)،
        والرابط ما بينعرف وقت الـ build، فلازم Suspense.
        الـ fallback هو كل البرومتات بدون فلترة: بيظهر فوراً ومفيد لمحركات البحث.
      */}
      <Suspense fallback={<PromptGrid prompts={prompts} />}>
        <PromptLibrary prompts={prompts} categories={categories} />
      </Suspense>
    </section>
  );
}
