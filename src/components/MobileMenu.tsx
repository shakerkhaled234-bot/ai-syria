"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";

type Props = {
  items: { href: string; label: string }[];
  label: string;
};

// قائمة الموبايل: بتظهر بس على الشاشات الصغيرة (md:hidden)
// النصوص بتجي مترجمة من الهيدر، فهالمكون ما بيحتاج يعرف شي عن الترجمة
export function MobileMenu({ items, label }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={label}
        aria-expanded={open}
        className="grid size-9 place-items-center rounded-lg border border-border text-muted"
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      {open && (
        // inset-x-0 بدل left-0 right-0: بيشتغل صح باللغتين
        <nav className="absolute inset-x-0 top-16 border-b border-border bg-background px-4 py-3">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2 text-muted hover:bg-surface hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
