import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import type { Locale } from "@/i18n/routing";
import type {
  Category,
  CategoryRow,
  PromptDetail,
  PromptRow,
  PromptSummary,
} from "@/lib/types";

// ── القراءة من قاعدة البيانات (مخزّنة) ──
// "use cache": النتيجة بتنحفظ وبتنبنى معها الصفحات ثابتة وقت الـ build.
// cacheLife("hours"): إذا عدّلت المحتوى بـ Supabase، بيبين بالموقع خلال ساعة تقريباً.

async function getAllData() {
  "use cache";
  cacheLife("hours");
  cacheTag("prompts");

  const supabase = createPublicClient();
  const [categories, prompts] = await Promise.all([
    supabase.from("categories").select("*").order("sort_order"),
    supabase.from("prompts").select("*").order("sort_order"),
  ]);

  if (categories.error) throw new Error(`categories: ${categories.error.message}`);
  if (prompts.error) throw new Error(`prompts: ${prompts.error.message}`);

  return {
    categories: categories.data as CategoryRow[],
    prompts: prompts.data as PromptRow[],
  };
}

// ── التحويل لنسخة بلغة وحدة ──

function localizeCategory(row: CategoryRow, locale: Locale): Category {
  return { slug: row.slug, icon: row.icon, name: locale === "ar" ? row.name_ar : row.name_en };
}

function localizeSummary(row: PromptRow, category: CategoryRow, locale: Locale): PromptSummary {
  const ar = locale === "ar";
  return {
    id: row.id,
    slug: row.slug,
    title: ar ? row.title_ar : row.title_en,
    description: ar ? row.description_ar : row.description_en,
    category: localizeCategory(category, locale),
  };
}

export async function getCategories(locale: Locale): Promise<Category[]> {
  const { categories } = await getAllData();
  return categories.map((c) => localizeCategory(c, locale));
}

export async function getPromptSummaries(locale: Locale): Promise<PromptSummary[]> {
  const { categories, prompts } = await getAllData();
  const byId = new Map(categories.map((c) => [c.id, c]));
  return prompts.map((p) => localizeSummary(p, byId.get(p.category_id)!, locale));
}

export async function getPromptSlugs(): Promise<string[]> {
  const { prompts } = await getAllData();
  return prompts.map((p) => p.slug);
}

export async function getPromptBySlug(slug: string, locale: Locale): Promise<PromptDetail | null> {
  const { categories, prompts } = await getAllData();
  const row = prompts.find((p) => p.slug === slug);
  if (!row) return null;
  const category = categories.find((c) => c.id === row.category_id)!;
  const ar = locale === "ar";

  return {
    ...localizeSummary(row, category, locale),
    body: ar ? row.body_ar : row.body_en,
    before: ar ? row.before_ar : row.before_en,
    why: (ar ? row.why_ar : row.why_en).split("\n").map((s) => s.trim()).filter(Boolean),
    variables: row.variables.map((v) => ({
      key: v.key,
      label: ar ? v.label_ar : v.label_en,
      example: ar ? v.example_ar : v.example_en,
      multiline: v.multiline,
    })),
  };
}

// للمفضلة: من قائمة id لبطاقات جاهزة
export async function getPromptSummariesByIds(ids: string[], locale: Locale) {
  const all = await getPromptSummaries(locale);
  const set = new Set(ids);
  return all.filter((p) => set.has(p.id));
}
