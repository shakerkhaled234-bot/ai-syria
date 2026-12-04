-- ============================================================================
-- AI Syria — الإعداد الأولي لقاعدة البيانات
-- شغّل هالملف مرة وحدة من: Supabase Dashboard → SQL Editor → New query → Run
-- ============================================================================


-- ----------------------------------------------------------------------------
-- 1) التصنيفات
-- ----------------------------------------------------------------------------
create table public.categories (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,             -- للرابط: /prompts?category=study
  name_ar     text not null,
  name_en     text not null,
  icon        text not null,                    -- إيموجي
  sort_order  int  not null default 0
);


-- ----------------------------------------------------------------------------
-- 2) البرومتات
-- ----------------------------------------------------------------------------
create table public.prompts (
  id              uuid primary key default gen_random_uuid(),
  slug            text not null unique,
  -- مفتاح أجنبي: ما بتقدر تحذف تصنيف وتحته برومتات (restrict)
  category_id     uuid not null references public.categories (id) on delete restrict,

  title_ar        text not null,
  title_en        text not null,
  description_ar  text not null,
  description_en  text not null,
  body_ar         text not null,                -- فيه متغيرات بالشكل {{key}}
  body_en         text not null,
  why_ar          text not null,                -- «ليش بيشتغل»: كل سطر نقطة
  why_en          text not null,
  before_ar       text not null,                -- البرومت «الضعيف» يلي بيكتبه أغلب الناس
  before_en       text not null,
  -- [{ key, label_ar, label_en, example_ar, example_en, multiline }]
  variables       jsonb not null default '[]'::jsonb
                  check (jsonb_typeof(variables) = 'array'),
  sort_order      int  not null default 0,
  created_at      timestamptz not null default now()
);

-- Postgres ما بيعمل index تلقائي على المفتاح الأجنبي، ونحنا منفلتر حسب التصنيف كتير
create index prompts_category_id_idx on public.prompts (category_id);


-- ----------------------------------------------------------------------------
-- 3) المفضلة — جدول ربط (كثير لكثير) بين المستخدمين والبرومتات
-- ----------------------------------------------------------------------------
create table public.favorites (
  user_id     uuid not null references auth.users (id)    on delete cascade,
  prompt_id   uuid not null references public.prompts (id) on delete cascade,
  created_at  timestamptz not null default now(),
  -- مفتاح أساسي مركّب: نفس المستخدم ما بيقدر يفضّل نفس البرومت مرتين
  primary key (user_id, prompt_id)
);

create index favorites_prompt_id_idx on public.favorites (prompt_id);


-- ----------------------------------------------------------------------------
-- 4) سجل المختبر — سجل للمستخدم، ومنه منعدّ الحد اليومي
-- ----------------------------------------------------------------------------
create table public.lab_requests (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references auth.users (id) on delete cascade,
  input        text not null check (char_length(input) between 10 and 4000),
  locale       text not null check (locale in ('ar', 'en')),
  -- pending: محجوز وعم نستنى الـ AI · done: خلص · failed: فشل (ما بينحسب من الحد)
  status       text not null default 'pending'
               check (status in ('pending', 'done', 'failed')),
  score        smallint check (score between 1 and 10),
  improved     text,
  changes      jsonb,                           -- قائمة شرح التغييرات (مصفوفة نصوص)
  provider     text,                            -- gemini أو groq
  created_at   timestamptz not null default now()
);

-- سؤال «كم مرة جرّب اليوم؟» بينسأل مع كل طلب، فبدو index
create index lab_requests_user_created_idx on public.lab_requests (user_id, created_at desc);
create index lab_requests_created_idx      on public.lab_requests (created_at desc);


-- ============================================================================
-- الصلاحيات (GRANT): مين مسموحله يحكي مع أي جدول أصلاً عن طريق الـ API.
-- هي الطبقة الأولى. RLS تحت هي الطبقة التانية: أي صفوف بالضبط.
-- منعطي أقل شي لازم: الزوار بيقرأوا المحتوى بس، والمسجلين بيعدّلوا مفضلتهم بس.
-- ============================================================================

grant usage on schema public to anon, authenticated, service_role;
grant select                 on public.categories, public.prompts to anon, authenticated;
grant select, insert, delete on public.favorites                  to authenticated;
grant select                 on public.lab_requests               to authenticated;
grant all                    on all tables in schema public        to service_role;


-- ============================================================================
-- RLS — أمان على مستوى الصف
-- القاعدة: منفعّل RLS على كل جدول (= ممنوع كل شي)، وبعدين منفتح بالضبط يلي بدنا ياه.
-- (select auth.uid()) بين قوسين: Postgres بيحسبها مرة وحدة بدل مرة لكل صف (أسرع).
-- ============================================================================

alter table public.categories   enable row level security;
alter table public.prompts      enable row level security;
alter table public.favorites    enable row level security;
alter table public.lab_requests enable row level security;

-- التصنيفات والبرومتات: قراءة للكل. ما في سياسة كتابة ← ولا حدا بيكتب من الموقع.
create policy "categories: public read"
  on public.categories for select
  to anon, authenticated
  using (true);

create policy "prompts: public read"
  on public.prompts for select
  to anon, authenticated
  using (true);

-- المفضلة: كل مستخدم بيشوف ويضيف ويحذف صفوفه بس
create policy "favorites: read own"
  on public.favorites for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "favorites: insert own"
  on public.favorites for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "favorites: delete own"
  on public.favorites for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- سجل المختبر: المستخدم بيقرأ سجله بس.
-- الكتابة ما إلها سياسة: بتصير من السيرفر حصراً عن طريق الدوال تحت.
create policy "lab_requests: read own"
  on public.lab_requests for select
  to authenticated
  using ((select auth.uid()) = user_id);


-- ============================================================================
-- دوال المختبر — حجز مكان من الحد بشكل «ذري» (atomic)
--
-- المشكلة: لو عدّينا بالكود ("كم طلب اليوم؟" وبعدين insert)، مستخدم بيبعت
-- 10 طلبات بنفس اللحظة بيعدّوا كلهن الفحص قبل ما ينكتب أي واحد.
-- الحل: قفل (advisory lock) + عدّ + حجز بنفس المعاملة.
--
-- الدوال security definer (بتشتغل بصلاحية صاحبها وبتتجاوز RLS)، فمنسحب
-- صلاحية تنفيذها من الكل ومنعطيها لـ service_role بس (المفتاح السري على السيرفر).
-- ============================================================================

-- ⚙️ الحد اليومي لكل مستخدم: مكان واحد بس. غيّر الرقم هون.
create or replace function public.lab_user_daily_limit()
returns int
language sql
immutable
as $$ select 5 $$;

create or replace function public.claim_lab_slot(
  p_user_id uuid,
  p_input   text,
  p_locale  text
)
returns table (request_id uuid, reason text)
language plpgsql
security definer
set search_path = ''
as $$
declare
  -- ⚙️ الحد العام للموقع كله: لازم يكون أقل من حد مزود الـ AI اليومي
  c_global_daily_limit constant int := 200;
  -- اليوم بيبلش منتصف الليل بتوقيت دمشق
  v_day_start timestamptz :=
    date_trunc('day', now() at time zone 'Asia/Damascus') at time zone 'Asia/Damascus';
  v_id uuid;
begin
  -- قفل عام لهالمعاملة بس: الطلبات المتزامنة بتستنى بعضها بالدور
  perform pg_advisory_xact_lock(hashtext('ai_syria_lab'));

  if (select count(*) from public.lab_requests
        where created_at >= v_day_start and status <> 'failed') >= c_global_daily_limit then
    return query select null::uuid, 'global_limit'::text;
    return;
  end if;

  if (select count(*) from public.lab_requests
        where user_id = p_user_id and created_at >= v_day_start and status <> 'failed') >= public.lab_user_daily_limit() then
    return query select null::uuid, 'user_limit'::text;
    return;
  end if;

  insert into public.lab_requests (user_id, input, locale)
  values (p_user_id, p_input, p_locale)
  returning id into v_id;

  return query select v_id, null::text;
end;
$$;

create or replace function public.complete_lab_request(
  p_request_id uuid,
  p_score      smallint,
  p_improved   text,
  p_changes    jsonb,
  p_provider   text
)
returns void
language sql
security definer
set search_path = ''
as $$
  update public.lab_requests
     set status = 'done', score = p_score, improved = p_improved,
         changes = p_changes, provider = p_provider
   where id = p_request_id and status = 'pending';
$$;

create or replace function public.fail_lab_request(p_request_id uuid)
returns void
language sql
security definer
set search_path = ''
as $$
  update public.lab_requests
     set status = 'failed'
   where id = p_request_id and status = 'pending';
$$;

-- كم طلب باقي للمستخدم اليوم (للعرض بالواجهة بس)
create or replace function public.lab_remaining_today()
returns int
language sql
stable
security invoker
set search_path = ''
as $$
  select greatest(0, public.lab_user_daily_limit() - count(*))::int
    from public.lab_requests
   where user_id = (select auth.uid())
     and status <> 'failed'
     and created_at >= date_trunc('day', now() at time zone 'Asia/Damascus') at time zone 'Asia/Damascus';
$$;

revoke execute on function public.claim_lab_slot(uuid, text, text)                    from public, anon, authenticated;
revoke execute on function public.complete_lab_request(uuid, smallint, text, jsonb, text) from public, anon, authenticated;
revoke execute on function public.fail_lab_request(uuid)                               from public, anon, authenticated;
grant  execute on function public.claim_lab_slot(uuid, text, text)                    to service_role;
grant  execute on function public.complete_lab_request(uuid, smallint, text, jsonb, text) to service_role;
grant  execute on function public.fail_lab_request(uuid)                               to service_role;
grant  execute on function public.lab_remaining_today()                                to authenticated;
grant  execute on function public.lab_user_daily_limit()                               to authenticated, service_role;
