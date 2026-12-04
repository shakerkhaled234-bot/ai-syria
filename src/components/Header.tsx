import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import { MobileMenu } from "./MobileMenu";
import { UserNav, UserNavFallback } from "./UserNav";
import { Suspense } from "react";

// القائمة بمكان واحد، والهيدر والقائمة الموبايل بيستخدموها
export const navItems = [
  { href: "/prompts", key: "prompts" },
  { href: "/lab", key: "lab" },
  { href: "/myths", key: "myths" },
] as const;

export function Header() {
  const t = useTranslations("Nav");

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Logo />

        {/* القائمة للشاشات الكبيرة */}
        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <Suspense fallback={<UserNavFallback />}>
            <UserNav />
          </Suspense>
          <LanguageSwitcher />
          <ThemeToggle />
          <MobileMenu
            items={navItems.map((item) => ({ href: item.href, label: t(item.key) }))}
            label={t("openMenu")}
          />
        </div>
      </div>
    </header>
  );
}
