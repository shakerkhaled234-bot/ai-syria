"use client";

import { useOptimistic, useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { setFavorite } from "@/lib/actions/favorites";

// «تحديث متفائل» (optimistic): الزر بيتغير فوراً، والطلب بيروح للسيرفر بالخلفية.
// إذا فشل، الزر بيرجع لحالته وبتطلع رسالة.
export function FavoriteButton({ promptId, initial }: { promptId: string; initial: boolean }) {
  const t = useTranslations("Prompt");
  const [saved, setSaved] = useState(initial);
  const [optimistic, setOptimistic] = useOptimistic(saved);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState(false);

  function toggle() {
    const next = !optimistic;
    setError(false);
    startTransition(async () => {
      setOptimistic(next);
      const res = await setFavorite(promptId, next);
      if (res.ok) setSaved(next);
      else setError(true);
    });
  }

  return (
    <div className="flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={toggle}
        disabled={pending}
        aria-pressed={optimistic}
        className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
          optimistic
            ? "border-primary text-primary"
            : "border-border text-muted hover:text-foreground"
        }`}
      >
        {optimistic ? t("favoriteRemove") : t("favoriteAdd")}
      </button>
      {error && (
        <p role="alert" className="text-xs text-amber-500">
          {t("favoriteError")}
        </p>
      )}
    </div>
  );
}
