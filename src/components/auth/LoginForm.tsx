"use client";

import { useActionState, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { signIn, signInWithGoogle, signUp, type AuthState } from "@/lib/actions/auth";

const initial: AuthState = { status: "idle" };

export function LoginForm() {
  const t = useTranslations("Auth");
  const locale = useLocale();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") ?? "/account";
  const callbackError = searchParams.get("error") === "callback";

  const [mode, setMode] = useState<"login" | "signup">("login");
  // useActionState: بيربط الفورم بالـ Server Action، وبيعطينا آخر نتيجة + حالة الانتظار.
  // الفورم بيشتغل حتى قبل ما يتحمّل الجافاسكريبت (progressive enhancement).
  const [loginState, loginAction, loginPending] = useActionState(signIn, initial);
  const [signupState, signupAction, signupPending] = useActionState(signUp, initial);

  const state = mode === "login" ? loginState : signupState;
  const pending = mode === "login" ? loginPending : signupPending;

  const input =
    "w-full rounded-lg border border-border bg-background px-3 py-2.5 outline-none focus:border-primary";

  return (
    <div className="flex flex-col gap-5">
      {callbackError && (
        <p role="alert" className="rounded-lg border border-amber-500/40 p-3 text-sm text-amber-500">
          {t("errors.callback")}
        </p>
      )}

      <form action={signInWithGoogle}>
        <input type="hidden" name="locale" value={locale} />
        <input type="hidden" name="next" value={next} />
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 font-medium transition-colors hover:bg-surface"
        >
          <GoogleIcon />
          {t("google")}
        </button>
      </form>

      <div className="flex items-center gap-3 text-xs text-muted">
        <span className="h-px flex-1 bg-border" />
        {t("or")}
        <span className="h-px flex-1 bg-border" />
      </div>

      {state.status === "check_email" ? (
        <p role="status" className="rounded-lg border border-primary/40 p-4 text-sm leading-relaxed">
          {t("checkEmail")}
        </p>
      ) : (
        <form action={mode === "login" ? loginAction : signupAction} className="flex flex-col gap-4">
          <input type="hidden" name="locale" value={locale} />
          <input type="hidden" name="next" value={next} />

          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-sm font-medium">
              {t("email")}
            </label>
            <input id="email" name="email" type="email" required autoComplete="email" dir="ltr" className={input} />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="text-sm font-medium">
              {t("password")}
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              minLength={8}
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              dir="ltr"
              aria-describedby="password-hint"
              className={input}
            />
            <p id="password-hint" className="text-xs text-muted">
              {t("passwordHint")}
            </p>
          </div>

          {state.status === "error" && state.error && (
            <p role="alert" className="text-sm text-amber-500">
              {t(`errors.${state.error}`)}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="rounded-lg bg-primary px-4 py-2.5 font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {pending ? t("submitting") : mode === "login" ? t("submitLogin") : t("submitSignup")}
          </button>
        </form>
      )}

      <button
        type="button"
        onClick={() => setMode(mode === "login" ? "signup" : "login")}
        className="text-sm text-primary hover:underline"
      >
        {mode === "login" ? t("toSignup") : t("toLogin")}
      </button>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
      <path fill="#4285F4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h6a5.1 5.1 0 0 1-2.2 3.4v2.8h3.6c2.1-1.9 3.2-4.8 3.2-8.2z" />
      <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.8c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.9A11 11 0 0 0 12 23z" />
      <path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7H2.1a11 11 0 0 0 0 10l3.7-2.9z" />
      <path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2A11 11 0 0 0 2.1 7l3.7 2.9C6.7 7.3 9.1 5.4 12 5.4z" />
    </svg>
  );
}
