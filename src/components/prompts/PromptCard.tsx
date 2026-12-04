import { Link } from "@/i18n/navigation";
import type { PromptSummary } from "@/lib/types";

// بطاقة برومت. ما فيها hooks، فبتنستخدم من Server أو Client Components.
export function PromptCard({ prompt }: { prompt: PromptSummary }) {
  return (
    <Link
      href={`/prompts/${prompt.slug}`}
      className="group flex flex-col gap-3 rounded-xl border border-border bg-surface p-5 transition-colors hover:border-primary"
    >
      <span className="w-fit rounded-full border border-border px-2.5 py-0.5 text-xs text-muted">
        <span aria-hidden="true">{prompt.category.icon}</span> {prompt.category.name}
      </span>
      <h3 className="font-bold leading-snug group-hover:text-primary">{prompt.title}</h3>
      <p className="line-clamp-3 text-sm leading-relaxed text-muted">{prompt.description}</p>
    </Link>
  );
}

export function PromptGrid({ prompts }: { prompts: PromptSummary[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {prompts.map((p) => (
        <PromptCard key={p.id} prompt={p} />
      ))}
    </div>
  );
}
