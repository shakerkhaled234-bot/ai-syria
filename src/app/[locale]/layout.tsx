import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing, getDirection, asLocale } from "@/i18n/routing";
import { siteUrl } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "../globals.css";

// منبني نسخة ثابتة من كل صفحة لكل لغة وقت الـ build (أسرع للزائر)
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// عنوان ووصف الصفحة (مهمين للـ SEO) بلغة الصفحة
export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return {
    metadataBase: new URL(siteUrl()),
    // الصفحات الداخلية بتعطي عنوانها بس، والقالب بيضيف اسم الموقع: «مختبر البرومت | AI Syria»
    title: { default: t("title"), template: "%s | AI Syria" },
    ...pageMetadata({ locale: asLocale(locale), path: "", description: t("description") }),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;

  // إذا حدا كتب /fr مثلاً، منعرضله صفحة 404
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // بيخبّر next-intl باللغة، فالصفحة بتنبنى ثابتة بدل ما تنحسب مع كل طلب
  setRequestLocale(locale);

  return (
    // suppressHydrationWarning لأنه next-themes بيضيف class="dark" قبل ما React يشتغل
    <html
      lang={locale}
      dir={getDirection(locale)}
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col font-sans">
        <NextIntlClientProvider>
          <ThemeProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
