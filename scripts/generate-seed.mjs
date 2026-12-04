// يولّد supabase/seed.sql من supabase/content/prompts.mjs
// الاستخدام:  node scripts/generate-seed.mjs
import { writeFileSync } from "node:fs";
import { categories, prompts } from "../supabase/content/prompts.mjs";

// نص آمن لـ SQL: منستخدم dollar-quoting مع وسم عشوائي، فما منحتاج نهرّب ولا علامة
const TAG = "$s$";
const q = (s) => {
  if (s.includes(TAG)) throw new Error(`Text contains ${TAG}`);
  return `${TAG}${s}${TAG}`;
};

// ── فحص المحتوى قبل التوليد ──
const errors = [];
const slugs = new Set();
const catSlugs = new Set(categories.map((c) => c.slug));
const required = ["slug", "category", "title_ar", "title_en", "description_ar", "description_en",
  "body_ar", "body_en", "why_ar", "why_en", "before_ar", "before_en"];

for (const p of prompts) {
  for (const f of required) if (!p[f]?.trim()) errors.push(`${p.slug}: missing ${f}`);
  if (slugs.has(p.slug)) errors.push(`${p.slug}: duplicate slug`);
  slugs.add(p.slug);
  if (!catSlugs.has(p.category)) errors.push(`${p.slug}: unknown category ${p.category}`);
  const keys = new Set(p.variables.map((x) => x.key));
  for (const lang of ["ar", "en"]) {
    const used = new Set([...p[`body_${lang}`].matchAll(/\{\{(\w+)\}\}/g)].map((m) => m[1]));
    for (const k of used) if (!keys.has(k)) errors.push(`${p.slug}: {{${k}}} in body_${lang} not defined`);
    for (const k of keys) if (!used.has(k)) errors.push(`${p.slug}: variable ${k} unused in body_${lang}`);
  }
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

// ── التوليد ──
let sql = `-- ⚠️ ملف مولّد تلقائياً من supabase/content/prompts.mjs — لا تعدّله بإيدك.
-- شغّله بعد 0001_init.sql. آمن تعيد تشغيله: بيحدّث الموجود (upsert).

`;

for (const c of categories) {
  sql += `insert into public.categories (slug, name_ar, name_en, icon, sort_order)
values (${q(c.slug)}, ${q(c.name_ar)}, ${q(c.name_en)}, ${q(c.icon)}, ${c.sort_order})
on conflict (slug) do update set name_ar = excluded.name_ar, name_en = excluded.name_en,
  icon = excluded.icon, sort_order = excluded.sort_order;\n\n`;
}

prompts.forEach((p, i) => {
  const cols = ["title_ar", "title_en", "description_ar", "description_en", "body_ar", "body_en",
    "why_ar", "why_en", "before_ar", "before_en"];
  sql += `insert into public.prompts (slug, category_id, ${cols.join(", ")}, variables, sort_order)
select ${q(p.slug)}, c.id, ${cols.map((k) => q(p[k])).join(",\n  ")},
  ${q(JSON.stringify(p.variables))}::jsonb, ${i + 1}
from public.categories c where c.slug = ${q(p.category)}
on conflict (slug) do update set category_id = excluded.category_id,
  ${cols.map((k) => `${k} = excluded.${k}`).join(", ")},
  variables = excluded.variables, sort_order = excluded.sort_order;\n\n`;
});

writeFileSync(new URL("../supabase/seed.sql", import.meta.url), sql);
console.log(`✓ seed.sql: ${categories.length} categories, ${prompts.length} prompts`);
