import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

// بتظهر لما notFound() تنستدعى (برومت أو مقال مو موجود، أو رابط غلط)
export default function NotFound() {
  const t = useTranslations("NotFound");
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center">
      <p className="font-mono text-5xl font-bold text-primary" dir="ltr">404</p>
      <h1 className="text-2xl font-bold">{t("title")}</h1>
      <p className="text-muted">{t("text")}</p>
      <Link href="/" className="text-primary hover:underline">
        {t("back")}
      </Link>
    </section>
  );
}
