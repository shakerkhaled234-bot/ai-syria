import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Logo } from "./Logo";

export function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <Logo />
          <p>{t("tagline")}</p>
        </div>
        <div className="flex flex-col gap-2 md:items-end">
          <Link href="/privacy" className="hover:text-foreground">
            {t("privacy")}
          </Link>
          <p>
            {/* dir="ltr" مشان ما تنقلب «© 2026 AI Syria» بالصفحة العربية */}
            <span dir="ltr">© 2026 AI Syria.</span> {t("rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
