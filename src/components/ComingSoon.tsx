import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

// صفحة مؤقتة للأقسام اللي لسا ما بنيناها
export function ComingSoon({ title }: { title: string }) {
  const t = useTranslations("ComingSoon");

  return (
    <section className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center">
      <span className="rounded-full border border-border px-3 py-1 text-xs text-secondary">
        {t("title")}
      </span>
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="text-muted">{t("text")}</p>
      <Link href="/" className="text-primary hover:underline">
        {t("back")}
      </Link>
    </section>
  );
}
