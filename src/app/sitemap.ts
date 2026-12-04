import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { siteUrl } from "@/lib/env";
import { getPromptSlugs } from "@/lib/data/prompts";
import { mythSlugs } from "@/content/myths";

// خريطة الموقع لمحركات البحث: كل صفحة باللغتين، ومع كل وحدة رابط النسخة التانية
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const promptSlugs = await getPromptSlugs();

  const paths = [
    "",
    "/prompts",
    "/lab",
    "/myths",
    "/privacy",
    ...promptSlugs.map((s) => `/prompts/${s}`),
    ...mythSlugs.map((s) => `/myths/${s}`),
  ];

  return paths.map((path) => ({
    url: `${base}/${routing.defaultLocale}${path}`,
    alternates: {
      languages: Object.fromEntries(routing.locales.map((l) => [l, `${base}/${l}${path}`])),
    },
  }));
}
