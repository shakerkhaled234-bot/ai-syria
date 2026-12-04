import type { ComponentType } from "react";
import type { Locale } from "@/i18n/routing";

// قائمة المقالات (الترتيب = ترتيب العرض). لإضافة مقال:
// 1. اكتب slug.ar.mdx و slug.en.mdx بهالمجلد (مع export const meta).
// 2. ضيف الـ slug هون.
export const mythSlugs = [
  "ai-will-take-all-jobs",
  "one-click-website",
  "ai-is-always-right",
  "ai-understands-like-us",
] as const;

export type MythMeta = {
  title: string;
  description: string;
  myth: string;
  fact: string;
  minutes: number;
};

type MythModule = { default: ComponentType; meta: MythMeta };

export function isMythSlug(slug: string): slug is (typeof mythSlugs)[number] {
  return (mythSlugs as readonly string[]).includes(slug);
}

export async function loadMyth(slug: string, locale: Locale): Promise<MythModule | null> {
  if (!isMythSlug(slug)) return null;
  return (await import(`./${slug}.${locale}.mdx`)) as MythModule;
}

export async function getMythList(locale: Locale) {
  return Promise.all(
    mythSlugs.map(async (slug) => ({ slug, meta: (await loadMyth(slug, locale))!.meta })),
  );
}
