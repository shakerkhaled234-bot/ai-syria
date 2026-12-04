import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { asLocale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { LoginForm } from "@/components/auth/LoginForm";

export async function generateMetadata({ params }: PageProps<"/[locale]/login">) {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "Auth" });
  return {
    ...pageMetadata({ locale, path: "/login", title: t("loginTitle"), description: t("subtitle") }),
    robots: { index: false }, // صفحة الدخول ما إلها داعي تطلع بنتائج البحث
  };
}

export default async function LoginPage({ params }: PageProps<"/[locale]/login">) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations("Auth");

  return (
    <section className="mx-auto flex max-w-md flex-col gap-6 px-4 py-16">
      <header className="text-center">
        <h1 className="mb-2 text-3xl font-bold">{t("loginTitle")}</h1>
        <p className="text-muted">{t("subtitle")}</p>
      </header>
      <div className="rounded-xl border border-border bg-surface p-6">
        {/* الفورم بيقرأ ?next و ?error من الرابط، فبدو Suspense */}
        <Suspense fallback={<div className="h-80" />}>
          <LoginForm />
        </Suspense>
      </div>
    </section>
  );
}
