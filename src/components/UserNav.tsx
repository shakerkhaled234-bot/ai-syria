import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getCurrentUser } from "@/lib/auth";

// زر «دخول» أو «حسابي» بالهيدر.
// بيقرأ الجلسة (كوكيز)، فالهيدر بيحطه جوّا <Suspense>: باقي الصفحة بتنبنى ثابتة
// وهالزر لحاله بيوصل مع الطلب.
export async function UserNav() {
  const [user, t] = await Promise.all([getCurrentUser(), getTranslations("Nav")]);

  return user ? (
    <Link
      href="/account"
      className="h-9 content-center rounded-lg border border-border px-3 text-sm text-muted transition-colors hover:text-foreground"
    >
      {t("account")}
    </Link>
  ) : (
    <Link
      href="/login"
      className="h-9 content-center rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
    >
      {t("login")}
    </Link>
  );
}

// نفس حجم الزر، مشان ما «ينط» الهيدر لما يوصل الزر الحقيقي
export function UserNavFallback() {
  return <span className="h-9 w-16 animate-pulse rounded-lg bg-surface" aria-hidden="true" />;
}
