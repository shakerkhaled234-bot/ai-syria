import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { asLocale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { getPromptBySlug, getPromptSlugs } from "@/lib/data/prompts";
import { fillTemplate } from "@/lib/prompt-template";
import { pageMetadata } from "@/lib/seo";
import { getCurrentUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { PromptPlayground } from "@/components/prompts/PromptPlayground";
import { FavoriteButton } from "@/components/prompts/FavoriteButton";

// كل البرومتات بتنبنى صفحات ثابتة وقت الـ build (للغتين)
export async function generateStaticParams() {
  const slugs = await getPromptSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/prompts/[slug]">) {
  const { locale: raw, slug } = await params;
  const locale = asLocale(raw);
  const prompt = await getPromptBySlug(slug, locale);
  if (!prompt) return {};
  return pageMetadata({
    locale,
    path: `/prompts/${slug}`,
    title: prompt.title,
    description: prompt.description,
  });
}

export default async function PromptPage({ params }: PageProps<"/[locale]/prompts/[slug]">) {
  const { locale: raw, slug } = await params;
  const locale = asLocale(raw);
  setRequestLocale(locale);

  const prompt = await getPromptBySlug(slug, locale);
  if (!prompt) notFound();

  const t = await getTranslations("Prompt");
  const tc = await getTranslations("Common");
  const examples = Object.fromEntries(prompt.variables.map((v) => [v.key, v.example]));

  return (
    <article className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-10">
      {/* العنوان */}
      <header className="flex flex-col gap-4">
        <Link href="/prompts" className="w-fit text-sm text-muted hover:text-foreground">
          <span aria-hidden="true" className="inline-block rtl:rotate-180">←</span>{" "}
          {tc("backToLibrary")}
        </Link>
        <Link
          href={`/prompts?category=${prompt.category.slug}`}
          className="w-fit rounded-full border border-border px-2.5 py-0.5 text-xs text-muted hover:text-foreground"
        >
          <span aria-hidden="true">{prompt.category.icon}</span> {prompt.category.name}
        </Link>
        <h1 className="text-3xl font-bold leading-tight md:text-4xl">{prompt.title}</h1>
        <p className="max-w-3xl text-lg text-muted">{prompt.description}</p>

        {/* زر المفضلة بيحتاج يعرف المستخدم، فبيوصل لحاله وما بيأخّر باقي الصفحة */}
        <Suspense fallback={<div className="h-9 w-36 animate-pulse rounded-lg bg-surface" />}>
          <FavoriteSlot promptId={prompt.id} slug={prompt.slug} />
        </Suspense>
      </header>

      <PromptPlayground body={prompt.body} variables={prompt.variables} />

      {/* ليش بيشتغل */}
      <section className="rounded-xl border border-border bg-surface p-6">
        <h2 className="mb-4 text-xl font-bold">{t("whyTitle")}</h2>
        <ul className="flex flex-col gap-3">
          {prompt.why.map((point) => (
            <li key={point} className="flex gap-3 leading-relaxed">
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* قبل وبعد */}
      <section>
        <h2 className="mb-4 text-xl font-bold">{t("beforeAfterTitle")}</h2>
        <div className="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="flex flex-col gap-3 rounded-xl border border-border border-s-4 border-s-amber-500 bg-surface p-5">
            <p className="text-xs font-bold text-amber-500">{t("beforeLabel")}</p>
            <p className="text-lg">«{prompt.before}»</p>
            <p className="text-sm text-muted">{t("beforeNote")}</p>
            <Link
              href={`/lab?q=${encodeURIComponent(prompt.before)}`}
              className="mt-auto w-fit text-sm text-primary hover:underline"
            >
              {t("tryBeforeInLab")}
            </Link>
          </div>
          <div className="flex flex-col gap-3 rounded-xl border border-border border-s-4 border-s-primary bg-surface p-5">
            <p className="text-xs font-bold text-primary">{t("afterLabel")}</p>
            <pre className="whitespace-pre-wrap font-sans text-sm leading-7">
              {fillTemplate(prompt.body, examples)}
            </pre>
          </div>
        </div>
      </section>
    </article>
  );
}

async function FavoriteSlot({ promptId, slug }: { promptId: string; slug: string }) {
  const user = await getCurrentUser();
  if (!user) {
    const t = await getTranslations("Prompt");
    return (
      <Link href={`/login?next=/prompts/${slug}`} className="w-fit text-sm text-primary hover:underline">
        {t("loginToSave")}
      </Link>
    );
  }

  const supabase = await createClient();
  const { data } = await supabase
    .from("favorites")
    .select("prompt_id")
    .eq("prompt_id", promptId)
    .maybeSingle();

  return <FavoriteButton promptId={promptId} initial={Boolean(data)} />;
}
