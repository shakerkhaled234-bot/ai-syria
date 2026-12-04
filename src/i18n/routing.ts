import { defineRouting } from "next-intl/routing";

// المكان الوحيد اللي منعرّف فيه اللغات المدعومة
export const routing = defineRouting({
  locales: ["ar", "en"],
  defaultLocale: "ar",
});

export type Locale = (typeof routing.locales)[number];

// params.locale نوعها string. هالدالة بتحوّلها لـ Locale (والـ layout أصلاً بيرجّع 404 لأي لغة تانية)
export function asLocale(locale: string): Locale {
  return (routing.locales as readonly string[]).includes(locale)
    ? (locale as Locale)
    : routing.defaultLocale;
}

// اتجاه الكتابة لكل لغة
export function getDirection(locale: string): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}
