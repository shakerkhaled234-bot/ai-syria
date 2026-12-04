"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { fillTemplate, splitTemplate } from "@/lib/prompt-template";
import type { Variable } from "@/lib/types";
import { CopyButton } from "@/components/CopyButton";

// خانات المتغيرات + معاينة مباشرة + زر نسخ
export function PromptPlayground({ body, variables }: { body: string; variables: Variable[] }) {
  const t = useTranslations("Prompt");
  const [values, setValues] = useState<Record<string, string>>({});

  const labels = Object.fromEntries(variables.map((v) => [v.key, v.label]));
  const filled = fillTemplate(body, values);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      {/* الخانات */}
      <div className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-5">
        <div>
          <h2 className="font-bold">{t("fillTitle")}</h2>
          <p className="mt-1 text-sm text-muted">{t("fillHint")}</p>
        </div>

        {variables.map((v) => {
          const id = `var-${v.key}`;
          const common = {
            id,
            value: values[v.key] ?? "",
            placeholder: v.example,
            onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
              setValues((prev) => ({ ...prev, [v.key]: e.target.value })),
            className:
              "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none placeholder:text-muted/60 focus:border-primary",
          };
          return (
            <div key={v.key} className="flex flex-col gap-1.5">
              <label htmlFor={id} className="text-sm font-medium">
                {v.label}
              </label>
              {v.multiline ? <textarea rows={5} {...common} /> : <input type="text" {...common} />}
            </div>
          );
        })}

        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={() => setValues(Object.fromEntries(variables.map((v) => [v.key, v.example])))}
            className="rounded-lg border border-border px-3 py-1.5 text-sm text-muted hover:text-foreground"
          >
            {t("useExample")}
          </button>
          <button
            type="button"
            onClick={() => setValues({})}
            className="rounded-lg border border-border px-3 py-1.5 text-sm text-muted hover:text-foreground"
          >
            {t("clear")}
          </button>
        </div>
      </div>

      {/* المعاينة */}
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-bold">{t("previewTitle")}</h2>
          <CopyButton text={filled} />
        </div>
        <pre className="max-h-[32rem] overflow-auto whitespace-pre-wrap rounded-lg bg-background p-4 font-sans text-sm leading-7">
          {splitTemplate(body).map((part, i) =>
            part.type === "text" ? (
              <span key={i}>{part.value}</span>
            ) : values[part.value]?.trim() ? (
              <mark key={i} className="rounded bg-primary/15 px-0.5 text-foreground">
                {values[part.value]}
              </mark>
            ) : (
              <mark key={i} className="rounded bg-secondary/15 px-1 text-secondary">
                [{labels[part.value] ?? part.value}]
              </mark>
            ),
          )}
        </pre>
      </div>
    </div>
  );
}
