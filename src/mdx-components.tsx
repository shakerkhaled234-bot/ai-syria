import type { MDXComponents } from "mdx/types";
import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";

// شكل عناصر الـ Markdown بالمقالات. ملف إجباري لـ @next/mdx.
// الروابط الداخلية (/prompts/...) بتمرق من Link تبع next-intl فبتاخد اللغة لحالها.
const components: MDXComponents = {
  h2: (props) => <h2 className="mt-10 mb-3 text-2xl font-bold" {...props} />,
  h3: (props) => <h3 className="mt-6 mb-2 text-lg font-bold" {...props} />,
  p: (props) => <p className="mb-4 leading-8" {...props} />,
  ul: (props) => <ul className="mb-4 flex list-disc flex-col gap-2 ps-6 leading-8" {...props} />,
  ol: (props) => <ol className="mb-4 flex list-decimal flex-col gap-2 ps-6 leading-8" {...props} />,
  strong: (props) => <strong className="font-bold text-foreground" {...props} />,
  blockquote: (props) => (
    <blockquote className="my-6 rounded-lg border-s-4 border-s-primary bg-surface p-4 text-muted" {...props} />
  ),
  code: (props) => <code className="rounded bg-surface px-1.5 py-0.5 text-sm" {...props} />,
  a: ({ href = "", ...props }: ComponentProps<"a">) =>
    href.startsWith("/") ? (
      <Link href={href} className="text-primary underline underline-offset-4" {...props} />
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4" {...props} />
    ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
