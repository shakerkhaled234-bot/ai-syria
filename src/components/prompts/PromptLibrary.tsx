"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import type { Category, PromptSummary } from "@/lib/types";
import { PromptGrid } from "./PromptCard";

// البحث والفلترة بيصيروا بالمتصفح: 15 برومت (حتى 200) بيتحمّلوا مرة وحدة،
// والفلترة فورية بدون ما نرجع للسيرفر.
// الفلتر بينحفظ بالرابط (?category=study&q=...) مشان يقدر المستخدم يشاركه.

// توحيد الحروف العربية للبحث: «أ إ آ» ← «ا»، «ة» ← «ه»، «ى» ← «ي»، وحذف التشكيل
function normalize(text: string) {
  return text
    .toLowerCase()
    .replace(/[ً-ٰٟ]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .trim();
}

export function PromptLibrary({
  prompts,
  categories,
}: {
  prompts: PromptSummary[];
  categories: Category[];
}) {
  const t = useTranslations("Prompts");
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [category, setCategory] = useState(searchParams.get("category") ?? "");

  // تحديث الرابط بدون إعادة تحميل (Next بيتزامن مع history API)
  function syncUrl(next: { q?: string; category?: string }) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(next)) {
      if (value) params.set(key, value);
      else params.delete(key);
    }
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }

  const filtered = useMemo(() => {
    const q = normalize(query);
    return prompts.filter((p) => {
      if (category && p.category.slug !== category) return false;
      if (!q) return true;
      return normalize(`${p.title} ${p.description} ${p.category.name}`).includes(q);
    });
  }, [prompts, query, category]);

  const chip = (active: boolean) =>
    `rounded-full border px-3 py-1.5 text-sm transition-colors ${
      active
        ? "border-primary bg-primary text-primary-foreground"
        : "border-border text-muted hover:text-foreground"
    }`;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <label className="sr-only" htmlFor="prompt-search">
          {t("searchLabel")}
        </label>
        <input
          id="prompt-search"
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            syncUrl({ q: e.target.value });
          }}
          placeholder={t("searchPlaceholder")}
          className="w-full rounded-lg border border-border bg-surface px-4 py-3 outline-none focus:border-primary"
        />

        <div className="flex flex-wrap gap-2" role="group" aria-label={t("title")}>
          <button
            type="button"
            aria-pressed={!category}
            onClick={() => {
              setCategory("");
              syncUrl({ category: "" });
            }}
            className={chip(!category)}
          >
            {t("all")}
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              aria-pressed={category === c.slug}
              onClick={() => {
                setCategory(c.slug);
                syncUrl({ category: c.slug });
              }}
              className={chip(category === c.slug)}
            >
              <span aria-hidden="true">{c.icon}</span> {c.name}
            </button>
          ))}
        </div>

        <p className="text-sm text-muted" aria-live="polite">
          {t("results", { count: filtered.length })}
        </p>
      </div>

      {filtered.length > 0 ? (
        <PromptGrid prompts={filtered} />
      ) : (
        <p className="rounded-xl border border-dashed border-border p-10 text-center text-muted">
          {t("noResults")}
        </p>
      )}
    </div>
  );
}
