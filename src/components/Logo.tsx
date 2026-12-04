import { Link } from "@/i18n/navigation";

// اللوغو نص بس هلأ، و dir="ltr" لأنه الاسم إنكليزي حتى بالصفحة العربية
export function Logo() {
  return (
    <Link href="/" dir="ltr" className="flex shrink-0 items-center gap-2 whitespace-nowrap text-lg font-bold">
      <span className="grid size-8 place-items-center rounded-lg bg-primary font-mono text-sm text-primary-foreground">
        {"{ }"}
      </span>
      <span>
        AI <span className="text-primary">Syria</span>
      </span>
    </Link>
  );
}
