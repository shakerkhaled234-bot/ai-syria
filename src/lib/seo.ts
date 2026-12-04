import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { siteUrl } from "@/lib/env";

// يبني metadata موحّدة لأي صفحة: عنوان، ووصف، ورابط أساسي (canonical)،
// وروابط النسخة التانية باللغة التانية (hreflang)، وبيانات المشاركة (Open Graph).
// path بدون اللغة، مثلاً "/prompts" أو "" للرئيسية.
export function pageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: Locale;
  path: string;
  title?: string;
  description: string;
}): Metadata {
  const url = (l: string) => `${siteUrl()}/${l}${path}`;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: url(locale),
      languages: {
        ...Object.fromEntries(routing.locales.map((l) => [l, url(l)])),
        "x-default": url(routing.defaultLocale),
      },
    },
    openGraph: {
      ...(title ? { title } : {}),
      description,
      url: url(locale),
      siteName: "AI Syria",
      locale: locale === "ar" ? "ar_SY" : "en_US",
      type: "website",
    },
  };
}
