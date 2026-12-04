// أشكال البيانات كما هي بقاعدة البيانات (عمود لكل لغة)

export type PromptVariable = {
  key: string;
  label_ar: string;
  label_en: string;
  example_ar: string;
  example_en: string;
  multiline: boolean;
};

export type CategoryRow = {
  id: string;
  slug: string;
  name_ar: string;
  name_en: string;
  icon: string;
  sort_order: number;
};

export type PromptRow = {
  id: string;
  slug: string;
  category_id: string;
  title_ar: string;
  title_en: string;
  description_ar: string;
  description_en: string;
  body_ar: string;
  body_en: string;
  why_ar: string;
  why_en: string;
  before_ar: string;
  before_en: string;
  variables: PromptVariable[];
  sort_order: number;
};

// ── نسخ «محلية»: لغة وحدة بس، جاهزة للعرض ──
// منبعت للمتصفح يلي بيحتاجه بس، مو العمودين.

export type Category = { slug: string; name: string; icon: string };

export type Variable = { key: string; label: string; example: string; multiline: boolean };

export type PromptSummary = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: Category;
};

export type PromptDetail = PromptSummary & {
  body: string;
  why: string[];
  before: string;
  variables: Variable[];
};
