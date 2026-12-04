# دليل الإعداد خطوة بخطوة

الكود جاهز. هالدليل للشغلات يلي بتحتاج حساباتك إنت. امشي عليها بالترتيب.

---

## 1. Supabase: المشروع

1. على [supabase.com](https://supabase.com) اعمل مشروع جديد:
   - **Name:** `ai-syria`
   - **Database password:** قوية، واحفظها بمكان آمن.
   - **Region:** `Frankfurt (eu-central-1)` (الأقرب لسوريا).
2. استنى لحتى يجهز المشروع.

## 2. Supabase: قاعدة البيانات

1. من القائمة: **SQL Editor → New query**.
2. انسخ كل محتوى `supabase/migrations/0001_init.sql` والصقه، واكبس **Run**. لازم يطلع `Success`.
3. افتح query جديدة، والصق محتوى `supabase/seed.sql`، واكبس **Run**.
4. للتأكد: روح على **Table Editor**. لازم تشوف 4 صفوف بـ `categories` و15 صف بـ `prompts`.

> ⚠️ ملف الـ migration بينشغل **مرة وحدة بس**. أما ملف الـ seed فآمن تعيد تشغيله، لأنه بيحدّث الموجود.

## 3. Supabase: المفاتيح

من **Project Settings → API Keys**، وإذا ما في مفاتيح جديدة اكبس **Create new API keys**:

| المتغير | من وين | ملاحظة |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL | متل `https://abcd.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publishable key | بيبلش بـ `sb_publishable_` |
| `SUPABASE_SECRET_KEY` | Secret key | بيبلش بـ `sb_secret_`. **سري جداً** |

## 4. Supabase: تسجيل الدخول

### 4.1 الروابط
**Authentication → URL Configuration**:
- **Site URL:** `http://localhost:3000` (بتغيّره لرابط Vercel بعد النشر).
- **Redirect URLs:** ضيف هدول التنين:
  - `http://localhost:3000/api/auth/callback`
  - `https://YOUR-SITE.vercel.app/api/auth/callback` (بعد النشر)

### 4.2 الإيميل: لازم تختار ⚠️
خدمة الإيميل الافتراضية بـ Supabase **ما بتبعت إلا لأعضاء فريق المشروع** (يعني إلك إنت بس)، وحدّها رسالتين بالساعة. فالمستخدمين الحقيقيين ما رح يوصلهن رابط التأكيد. عندك خيارين:

- **الخيار أ (الأسهل للبداية):** **Authentication → Sign In / Providers → Email**، وطفّي **Confirm email**. هيك المستخدم بيدخل فوراً بعد التسجيل بدون إيميل. والكود جاهز لهالحالة.
  - العيب: حدا بيقدر يسجّل بإيميل مو إله. الحد العام للمختبر بيحميك من التكلفة.
- **الخيار ب (للإنتاج):** اربط SMTP خاص (Resend أو Brevo عندهن خطط مجانية) من **Authentication → Emails → SMTP Settings**، وخلّي **Confirm email** شغال.

### 4.3 Google (اختياري بس منصوح فيه)
1. على [console.cloud.google.com](https://console.cloud.google.com): اعمل مشروع، وبعدين **APIs & Services → OAuth consent screen**، وعبّي اسم التطبيق وإيميلك.
2. **Credentials → Create Credentials → OAuth client ID → Web application**.
3. بـ **Authorized redirect URIs** حط رابط الـ callback يلي بتلاقيه بـ Supabase (**Authentication → Sign In / Providers → Google**)، وشكله: `https://abcd.supabase.co/auth/v1/callback`.
4. انسخ **Client ID** و**Client Secret** لصفحة Google بـ Supabase، وفعّلها.

> إذا ما فعّلت Google، الزر رح يرجّع خطأ. فيا بتفعّله، يا بتشيل الزر من `LoginForm.tsx`.

## 5. مفاتيح الذكاء الاصطناعي (أخوك)

| المتغير | من وين |
|---|---|
| `GEMINI_API_KEY` | [aistudio.google.com](https://aistudio.google.com) → Get API key |
| `GEMINI_MODEL` | انسخ اسم نموذج من نفس اللوحة (نموذج «Flash» مناسب وسريع) |
| `GROQ_API_KEY` | [console.groq.com](https://console.groq.com) → API Keys |
| `GROQ_MODEL` | من console.groq.com → Models |

> أسماء النماذج بتتغير، فانسخها من اللوحة مو من أي درس. إذا حطيت Gemini بس، المختبر بيشتغل بدون احتياطي.

## 6. التشغيل محلياً

```bash
npm install
cp .env.example .env.local
# عبّي القيم بـ .env.local
npm run dev
```

افتح http://localhost:3000 وجرّب: المكتبة، والتسجيل، والمفضلة، والمختبر.

> ⚠️ الـ build بيقرأ البرومتات من Supabase ليبني الصفحات. يعني `npm run build` بيحتاج المفاتيح الصح.

## 7. GitHub

```bash
git add .
git commit -m "Add Supabase, prompt library, lab, accounts, myths and SEO"
git push
```

تأكد إنه `.env.local` **مو** مرفوع (`.gitignore` بيمنعه).

## 8. Vercel

1. على [vercel.com](https://vercel.com): **Add New → Project**، واختار الريبو.
2. بـ **Environment Variables** حط كل المتغيرات يلي بـ `.env.local`، وغيّر:
   - `NEXT_PUBLIC_SITE_URL` = رابط Vercel (متل `https://ai-syria.vercel.app`)
3. **Deploy**.
4. ارجع لـ Supabase (الخطوة 4.1): غيّر **Site URL** لرابط Vercel، وضيف رابط الـ callback تبعه.
5. إذا غيّرت أي متغير بعد النشر: **Deployments → Redeploy**.

## 9. قبل ما تعلن عن الموقع

- [ ] بـ `src/content/pages/privacy.ar.mdx` و`privacy.en.mdx`: بدّل `[إيميل التواصل]` بإيميل حقيقي.
- [ ] جرّب التسجيل من موبايل ومن متصفح تاني.
- [ ] جرّب المختبر 6 مرات، والسادسة لازم تقلك «خلصت تجاربك».
- [ ] افتح الموقع على نت ضعيف (DevTools → Network → Slow 4G).

---

## صيانة

**إضافة أو تعديل برومت:**
1. عدّل `supabase/content/prompts.mjs`.
2. `npm run seed` (بيفحص المحتوى وبيطلّع `seed.sql` جديد).
3. شغّل `seed.sql` بـ SQL Editor.
4. التعديل بيبين بالموقع خلال ساعة تقريباً، أو فوراً بعد Redeploy.

**إضافة مقال:** اكتب `slug.ar.mdx` و`slug.en.mdx` بـ `src/content/myths/`، وضيف الـ slug لـ `src/content/myths/index.ts`.

**تغيير الحد اليومي:** شغّل هالسطر بـ SQL Editor (بدّل 5 بالرقم يلي بدك ياه)، وعدّل نفس الرقم بـ `0001_init.sql` مشان يضل الملف مطابق:
```sql
create or replace function public.lab_user_daily_limit() returns int language sql immutable as $$ select 5 $$;
```
والحد العام (200 طلب باليوم للموقع كله) هو `c_global_daily_limit` جوّا `claim_lab_slot`. ونصوص الواجهة يلي بتذكر «5» موجودة بـ `messages/*.json`.
