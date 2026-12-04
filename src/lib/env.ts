// قراءة متغيرات البيئة بمكان واحد، مع رسالة خطأ واضحة إذا شي ناقص.
// ملاحظة: متغيرات NEXT_PUBLIC_ لازم تنقرا باسمها الكامل (process.env.NEXT_PUBLIC_X)
// مشان Next يقدر يبدّلها بقيمتها وقت الـ build. ما منقدر نقراها بـ process.env[name].

function required(value: string | undefined, name: string): string {
  if (!value) {
    throw new Error(`Missing environment variable: ${name}. Copy .env.example to .env.local and fill it in.`);
  }
  return value;
}

export function supabaseUrl() {
  return required(process.env.NEXT_PUBLIC_SUPABASE_URL, "NEXT_PUBLIC_SUPABASE_URL");
}

export function supabasePublishableKey() {
  return required(
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
  );
}

export function isSupabaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  );
}

// رابط الموقع الأساسي (للـ SEO وروابط تسجيل الدخول)
export function siteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
}
