# AI Syria

An educational website that corrects common misconceptions about AI for people with little experience, through a library of teaching prompts and an AI-powered Prompt Lab. Arabic-first (RTL) with full English support.

> **Core message:** AI is a powerful tool, but the result matches your understanding.

## Features

- **Prompt Library:** 15 bilingual prompts across 4 categories, with instant search (Arabic-aware normalization) and category filters synced to the URL. Each prompt page has live variable filling, one-click copy, a "why it works" breakdown, and a before/after comparison.
- **Prompt Lab:** users submit a prompt; the AI returns a score out of 10, an improved version, and an explanation of each change. Logged-in users only, 5 tries/day.
- **Myth or Fact?:** 4 short MDX articles in both languages.
- **Accounts:** email/password and Google sign-in, favorites, and lab history.
- **SEO:** per-page metadata, `hreflang` alternates, sitemap, robots.

## Stack

Next.js 16 (App Router, Cache Components, Partial Prefetching) · TypeScript · Tailwind CSS v4 · next-intl · Supabase (Postgres + Auth) · Zod · MDX · Google Gemini (primary) / Groq (fallback)

## Engineering decisions worth noting

- **Row Level Security on every table.** The publishable key is public by design; access is enforced in the database. Users can only read and modify their own favorites and history.
- **Race-safe daily limits.** A `security definer` Postgres function takes an advisory lock, checks the per-user and global limits, and reserves a slot in one transaction, so 10 parallel requests can't slip past a limit of 5. Failed AI calls are marked `failed` and don't count against the user.
- **Provider abstraction with automatic fallback.** The app calls one function, `improvePrompt()`. It tries Gemini, falls back to Groq on any failure (rate limit, outage, malformed JSON), and validates every AI response with Zod before trusting it.
- **Secrets never reach the browser.** AI keys and the Supabase secret key live only in server code guarded by `server-only`.
- **Prompt-injection guard.** The lab's system prompt treats user input strictly as text to evaluate, wrapped in delimiters.
- **Static-first rendering.** Public content is cached with `"use cache"` and prerendered; only session-dependent parts (user menu, favorite button, lab, account) stream in behind `<Suspense>`.
- **Open-redirect protection** on every post-login `next` parameter.

## Getting started

See [`docs/SETUP.md`](docs/SETUP.md) for the full setup (Supabase, auth providers, AI keys, deployment).

```bash
npm install
cp .env.example .env.local   # fill in the values
npm run dev
```

## Structure

```
messages/                 UI translations (ar.json, en.json)
supabase/migrations/      Schema, RLS policies, lab-limit functions
supabase/content/         Prompt library content (source of truth)
supabase/seed.sql         Generated from content: npm run seed
src/proxy.ts              Session refresh (Supabase) + locale routing (next-intl)
src/lib/supabase/         server (user session) · public (cached reads) · admin (secret key)
src/lib/ai/               Provider abstraction, system prompt, Zod schemas
src/lib/actions/          Server Actions: auth, favorites, lab
src/lib/data/             Cached data access for prompts
src/content/              MDX articles and privacy policy
src/app/[locale]/         Pages
src/app/api/auth/         OAuth / email confirmation callback
```
