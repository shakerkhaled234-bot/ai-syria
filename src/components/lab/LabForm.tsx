"use client";

import { useActionState, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { improvePromptAction, type LabState } from "@/lib/actions/lab";
import { CopyButton } from "@/components/CopyButton";

export function LabForm({ initialRemaining }: { initialRemaining: number | null }) {
  const t = useTranslations("Lab");
  const locale = useLocale();
  const searchParams = useSearchParams();
  // من صفحة البرومت: «جرّب النسخة الضعيفة بالمختبر» بيبعت النص بـ ?q=
  const [input, setInput] = useState(searchParams.get("q") ?? "");

  const [state, action, pending] = useActionState<LabState, FormData>(improvePromptAction, {
    status: "idle",
    remaining: initialRemaining,
  });

  const remaining = state.remaining ?? initialRemaining;
  const noTriesLeft = remaining === 0;

  return (
    <div className="flex flex-col gap-6">
      <form action={action} className="flex flex-col gap-3">
        <input type="hidden" name="locale" value={locale} />
        <label htmlFor="lab-input" className="font-medium">
          {t("inputLabel")}
        </label>
        <textarea
          id="lab-input"
          name="input"
          rows={6}
          required
          minLength={10}
          maxLength={4000}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t("placeholder")}
          className="w-full rounded-lg border border-border bg-background p-4 leading-7 outline-none focus:border-primary"
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col gap-0.5 text-sm text-muted">
            <span>{t("chars", { count: input.length })}</span>
            {remaining !== null && <span aria-live="polite">{t("remaining", { count: remaining })}</span>}
          </div>
          <button
            type="submit"
            disabled={pending || noTriesLeft || input.trim().length < 10}
            className="rounded-lg bg-primary px-5 py-2.5 font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {pending ? t("submitting") : t("submit")}
          </button>
        </div>
        <p className="text-xs leading-relaxed text-muted">
          {t("privacyNote")}{" "}
          <Link href="/privacy" className="underline hover:text-foreground">
            {t("privacyLink")}
          </Link>
        </p>
      </form>

      {state.status === "error" && (
        <p role="alert" className="rounded-lg border border-amber-500/40 p-4 text-sm text-amber-500">
          {t(`errors.${state.error}`)}
        </p>
      )}

      {pending && <ResultSkeleton />}

      {!pending && state.status === "success" && (
        <div className="flex flex-col gap-4" aria-live="polite">
          <ScoreBar score={state.result.score} label={t("scoreLabel")} />

          <section className="rounded-xl border border-border border-s-4 border-s-primary bg-surface p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="font-bold">{t("improvedTitle")}</h2>
              <CopyButton text={state.result.improved} />
            </div>
            <pre className="whitespace-pre-wrap font-sans text-sm leading-7">{state.result.improved}</pre>
            {state.result.improved.includes("[") && (
              <p className="mt-3 text-xs text-muted">{t("placeholderNote")}</p>
            )}
          </section>

          <section className="rounded-xl border border-border bg-surface p-5">
            <h2 className="mb-3 font-bold">{t("changesTitle")}</h2>
            <ol className="flex flex-col gap-3">
              {state.result.changes.map((c, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                    {i + 1}
                  </span>
                  <span>{c}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      )}
    </div>
  );
}

function ScoreBar({ score, label }: { score: number; label: string }) {
  // اللون حسب التقييم: ضعيف كهرماني، ومتوسط سماوي، وقوي زمردي
  const color = score <= 4 ? "bg-amber-500" : score <= 6 ? "bg-secondary" : "bg-primary";
  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <div className="mb-2 flex items-baseline justify-between">
        <span className="font-bold">{label}</span>
        <span className="text-2xl font-bold" dir="ltr">
          {score}
          <span className="text-base text-muted">/10</span>
        </span>
      </div>
      <div
        className="h-2.5 overflow-hidden rounded-full bg-background"
        role="meter"
        aria-valuemin={1}
        aria-valuemax={10}
        aria-valuenow={score}
        aria-label={label}
      >
        <div className={`h-full rounded-full ${color}`} style={{ width: `${score * 10}%` }} />
      </div>
    </div>
  );
}

function ResultSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      <div className="h-24 animate-pulse rounded-xl bg-surface" />
      <div className="h-48 animate-pulse rounded-xl bg-surface" />
      <div className="h-32 animate-pulse rounded-xl bg-surface" />
    </div>
  );
}
