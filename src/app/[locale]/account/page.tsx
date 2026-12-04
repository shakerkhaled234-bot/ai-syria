import { Suspense } from "react";
import { getFormatter, getTranslations, setRequestLocale } from "next-intl/server";
import { asLocale, type Locale } from "@/i18n/routing";
import { redirect } from "@/i18n/navigation";
import { getCurrentUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { getPromptSummariesByIds } from "@/lib/data/prompts";
import { signOut } from "@/lib/actions/auth";
import { PromptGrid } from "@/components/prompts/PromptCard";

export async function generateMetadata({ params }: PageProps<"/[locale]/account">) {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "Account" });
  return { title: t("title"), robots: { index: false } };
}

export default async function AccountPage({ params }: PageProps<"/[locale]/account">) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations("Account");

  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12">
      <h1 className="text-3xl font-bold md:text-4xl">{t("title")}</h1>
      <Suspense fallback={<div className="h-96 animate-pulse rounded-xl bg-surface" />}>
        <AccountContent locale={locale} />
      </Suspense>
    </section>
  );
}

type HistoryRow = {
  id: string;
  input: string;
  status: "pending" | "done" | "failed";
  score: number | null;
  improved: string | null;
  created_at: string;
};

async function AccountContent({ locale }: { locale: Locale }) {
  const user = await getCurrentUser();
  if (!user) {
    redirect({ href: "/login?next=/account", locale });
    return null;
  }

  const supabase = await createClient();
  // RLS بترجّع صفوف المستخدم بس، حتى لو ما كتبنا فلتر user_id
  const [favorites, history, t, format] = await Promise.all([
    supabase.from("favorites").select("prompt_id").order("created_at", { ascending: false }),
    supabase
      .from("lab_requests")
      .select("id, input, status, score, improved, created_at")
      .order("created_at", { ascending: false })
      .limit(20),
    getTranslations("Account"),
    getFormatter(),
  ]);

  const favoritePrompts = await getPromptSummariesByIds(
    (favorites.data ?? []).map((f) => f.prompt_id as string),
    locale,
  );
  const rows = (history.data ?? []) as HistoryRow[];

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-surface p-5">
        <p className="text-muted">{t("signedInAs", { email: user.email ?? "—" })}</p>
        <form action={signOut}>
          <input type="hidden" name="locale" value={locale} />
          <button
            type="submit"
            className="rounded-lg border border-border px-4 py-2 text-sm text-muted hover:text-foreground"
          >
            {t("signOut")}
          </button>
        </form>
      </div>

      <section>
        <h2 className="mb-4 text-xl font-bold">{t("favoritesTitle")}</h2>
        {favoritePrompts.length ? (
          <PromptGrid prompts={favoritePrompts} />
        ) : (
          <p className="rounded-xl border border-dashed border-border p-8 text-center text-muted">
            {t("noFavorites")}
          </p>
        )}
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold">{t("historyTitle")}</h2>
        {rows.length ? (
          <ul className="flex flex-col gap-3">
            {rows.map((r) => (
              <li key={r.id} className="rounded-xl border border-border bg-surface p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm">
                  <time dateTime={r.created_at} className="text-muted">
                    {format.dateTime(new Date(r.created_at), { dateStyle: "medium", timeStyle: "short" })}
                  </time>
                  {r.status === "done" && r.score !== null ? (
                    <span className="rounded-full bg-primary/15 px-2.5 py-0.5 font-bold text-primary" dir="ltr">
                      {t("score", { score: r.score })}
                    </span>
                  ) : (
                    <span className="text-xs text-muted">{t("statusFailed")}</span>
                  )}
                </div>
                <p className="line-clamp-2 text-sm">{r.input}</p>
                {r.improved && (
                  <details className="mt-3">
                    <summary className="cursor-pointer text-sm text-primary">{t("showImproved")}</summary>
                    <pre className="mt-2 whitespace-pre-wrap rounded-lg bg-background p-3 font-sans text-sm leading-7">
                      {r.improved}
                    </pre>
                  </details>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-xl border border-dashed border-border p-8 text-center text-muted">
            {t("noHistory")}
          </p>
        )}
      </section>
    </>
  );
}
