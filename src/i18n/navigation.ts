import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// نسخ من Link و useRouter بتعرف اللغة الحالية لحالها
// يعني <Link href="/prompts"> بتصير /ar/prompts أو /en/prompts تلقائياً
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
