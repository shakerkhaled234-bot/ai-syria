-- ⚠️ ملف مولّد تلقائياً من supabase/content/prompts.mjs — لا تعدّله بإيدك.
-- شغّله بعد 0001_init.sql. آمن تعيد تشغيله: بيحدّث الموجود (upsert).

insert into public.categories (slug, name_ar, name_en, icon, sort_order)
values ($s$study$s$, $s$دراسة جامعية$s$, $s$University study$s$, $s$🎓$s$, 1)
on conflict (slug) do update set name_ar = excluded.name_ar, name_en = excluded.name_en,
  icon = excluded.icon, sort_order = excluded.sort_order;

insert into public.categories (slug, name_ar, name_en, icon, sort_order)
values ($s$coding$s$, $s$برمجة$s$, $s$Programming$s$, $s$💻$s$, 2)
on conflict (slug) do update set name_ar = excluded.name_ar, name_en = excluded.name_en,
  icon = excluded.icon, sort_order = excluded.sort_order;

insert into public.categories (slug, name_ar, name_en, icon, sort_order)
values ($s$career$s$, $s$شغل ومهنة$s$, $s$Work & career$s$, $s$💼$s$, 3)
on conflict (slug) do update set name_ar = excluded.name_ar, name_en = excluded.name_en,
  icon = excluded.icon, sort_order = excluded.sort_order;

insert into public.categories (slug, name_ar, name_en, icon, sort_order)
values ($s$business$s$, $s$مصالح صغيرة$s$, $s$Small business$s$, $s$🏪$s$, 4)
on conflict (slug) do update set name_ar = excluded.name_ar, name_en = excluded.name_en,
  icon = excluded.icon, sort_order = excluded.sort_order;

insert into public.prompts (slug, category_id, title_ar, title_en, description_ar, description_en, body_ar, body_en, why_ar, why_en, before_ar, before_en, variables, sort_order)
select $s$explain-concept-step-by-step$s$, c.id, $s$اشرحلي مفهوم صعب خطوة بخطوة$s$,
  $s$Explain a hard concept step by step$s$,
  $s$بدل ما تاخد تعريف جاهز، خلّي الـ AI يبني الفهم معك من الأساس ويتأكد إنك فهمت.$s$,
  $s$Instead of a ready-made definition, let the AI build understanding with you from the ground up and check that you got it.$s$,
  $s$أنا طالب جامعي بدرس مادة {{subject}}، وبدي افهم مفهوم «{{concept}}» فهم حقيقي مو حفظ.
يلي بعرفه هلق: {{known}}.

اشرحلي على هالترتيب:
1. الفكرة الأساسية بجملتين بلغة بسيطة، بدون مصطلحات.
2. تشبيه من الحياة اليومية.
3. مثال عملي صغير بالأرقام أو بالخطوات.
4. أشهر غلطتين بيعملوهن الطلاب بهالمفهوم.
5. بالآخر اسألني 3 أسئلة قصيرة لتتأكد إني فهمت، وما تعطيني الأجوبة لحتى جاوب.

إذا في جزء من شرحك بيعتمد على مفهوم تاني لازم افهمه قبل، نبّهني عليه.$s$,
  $s$I'm a university student taking {{subject}}, and I want to truly understand "{{concept}}", not memorize it.
What I already know: {{known}}.

Explain it in this order:
1. The core idea in two sentences of plain language, no jargon.
2. An analogy from everyday life.
3. A small worked example with numbers or steps.
4. The two most common mistakes students make with this concept.
5. Finally, ask me 3 short questions to check my understanding, and don't give the answers until I reply.

If part of your explanation depends on another concept I need to understand first, point it out.$s$,
  $s$بتعطي الـ AI مستواك الحالي، فبيبلش من عندك مو من الصفر ولا من فوق راسك.
الترتيب المحدد (فكرة، تشبيه، مثال، أخطاء) بيمشي متل ما الدماغ بيتعلم.
الأسئلة بالآخر بتحوّل القراءة السلبية لتعلّم فعلي، لأنك مجبور تفكر.
طلب التنبيه على المتطلبات بيكشف الثغرات يلي ما كنت بتعرف إنها عندك.$s$,
  $s$Giving the AI your current level makes it start where you are, not from zero or over your head.
A fixed order (idea, analogy, example, mistakes) follows how people actually learn.
The questions at the end turn passive reading into active learning, because you have to think.
Asking for prerequisites exposes gaps you didn't know you had.$s$,
  $s$شو يعني Round Robin؟$s$,
  $s$What is Round Robin?$s$,
  $s$[{"key":"concept","label_ar":"المفهوم","label_en":"Concept","example_ar":"الجدولة بخوارزمية Round Robin","example_en":"Round Robin scheduling","multiline":false},{"key":"subject","label_ar":"المادة","label_en":"Subject","example_ar":"نظم التشغيل","example_en":"Operating systems","multiline":false},{"key":"known","label_ar":"شو بتعرف عنه هلق","label_en":"What you already know","example_ar":"بعرف إنه في عمليات بتستنى دورها على المعالج","example_en":"I know processes wait for their turn on the CPU","multiline":false}]$s$::jsonb, 1
from public.categories c where c.slug = $s$study$s$
on conflict (slug) do update set category_id = excluded.category_id,
  title_ar = excluded.title_ar, title_en = excluded.title_en, description_ar = excluded.description_ar, description_en = excluded.description_en, body_ar = excluded.body_ar, body_en = excluded.body_en, why_ar = excluded.why_ar, why_en = excluded.why_en, before_ar = excluded.before_ar, before_en = excluded.before_en,
  variables = excluded.variables, sort_order = excluded.sort_order;

insert into public.prompts (slug, category_id, title_ar, title_en, description_ar, description_en, body_ar, body_en, why_ar, why_en, before_ar, before_en, variables, sort_order)
select $s$lecture-summary-for-review$s$, c.id, $s$لخّصلي المحاضرة للمراجعة$s$,
  $s$Summarize a lecture for revision$s$,
  $s$ملخص مرتب بيفصل الأساسي عن التفاصيل، مع أسئلة امتحان متوقعة، وبدون ما يخترع معلومات.$s$,
  $s$A structured summary that separates essentials from details, with likely exam questions, and without inventing facts.$s$,
  $s$هاد نص محاضرة من مادة {{subject}}. بدي ملخص للمراجعة قبل الامتحان.

القواعد:
- اعتمد على النص يلي تحت بس. إذا في شي مو واضح أو ناقص، قول إنه ناقص وما تكمّله من عندك.
- ابدأ بـ «الفكرة الكبيرة» للمحاضرة بسطر واحد.
- بعدين النقاط الأساسية كقائمة، وكل نقطة سطر أو سطرين.
- افصل المصطلحات المهمة بجدول: المصطلح | معناه بكلمات بسيطة.
- بالآخر اكتب 5 أسئلة ممكن تجي بالامتحان، من السهل للصعب.

نص المحاضرة:
"""
{{lecture}}
"""$s$,
  $s$Below is a lecture from {{subject}}. I need a revision summary before the exam.

Rules:
- Use only the text below. If something is unclear or missing, say so instead of filling it in yourself.
- Start with the lecture's "big idea" in one line.
- Then the key points as a list, one or two lines each.
- Put important terms in a table: Term | Meaning in simple words.
- End with 5 questions that could appear on the exam, from easy to hard.

Lecture text:
"""
{{lecture}}
"""$s$,
  $s$«اعتمد على النص بس» بتقلل الهلوسة: الـ AI ما بيضيف معلومات من عنده ممكن تكون غلط أو مو بمنهاجك.
الفواصل """ بتفصل التعليمات عن المحتوى، فما بيخلط بيناتهن.
الشكل المحدد (فكرة، نقاط، جدول، أسئلة) بيعطيك ملخص قابل للمراجعة مو فقرة طويلة.
أسئلة الامتحان بتنقلك من «قريت» لـ «بقدر جاوب».$s$,
  $s$"Use only the text" reduces hallucination: the AI won't add facts that may be wrong or outside your syllabus.
The """ delimiters separate instructions from content so they don't get mixed up.
A fixed format (idea, points, table, questions) gives you something you can revise from, not a wall of text.
Exam questions move you from "I read it" to "I can answer it".$s$,
  $s$لخصلي هالمحاضرة$s$,
  $s$Summarize this lecture$s$,
  $s$[{"key":"subject","label_ar":"المادة","label_en":"Subject","example_ar":"قواعد البيانات","example_en":"Databases","multiline":false},{"key":"lecture","label_ar":"نص المحاضرة","label_en":"Lecture text","example_ar":"(الصق هون نص المحاضرة أو ملاحظاتك...)","example_en":"(Paste the lecture text or your notes here...)","multiline":true}]$s$::jsonb, 2
from public.categories c where c.slug = $s$study$s$
on conflict (slug) do update set category_id = excluded.category_id,
  title_ar = excluded.title_ar, title_en = excluded.title_en, description_ar = excluded.description_ar, description_en = excluded.description_en, body_ar = excluded.body_ar, body_en = excluded.body_en, why_ar = excluded.why_ar, why_en = excluded.why_en, before_ar = excluded.before_ar, before_en = excluded.before_en,
  variables = excluded.variables, sort_order = excluded.sort_order;

insert into public.prompts (slug, category_id, title_ar, title_en, description_ar, description_en, body_ar, body_en, why_ar, why_en, before_ar, before_en, variables, sort_order)
select $s$quiz-me-one-by-one$s$, c.id, $s$اختبرني سؤال سؤال$s$,
  $s$Quiz me one question at a time$s$,
  $s$حوّل الـ AI لمدرّس بيسألك، وبيصحح، وبيشرح غلطك، وبيرفع الصعوبة حسب أدائك.$s$,
  $s$Turn the AI into a tutor that asks, corrects, explains your mistakes, and adjusts difficulty to your performance.$s$,
  $s$بدي تختبرني بموضوع: {{topic}}.

طريقة الاختبار:
- اسألني {{count}} أسئلة، **سؤال واحد بكل رسالة**، واستنى جوابي.
- نوّع بين: سؤال تعريف، وسؤال تطبيق (مسألة)، وسؤال «ليش».
- بعد كل جواب: قلّي صح أو غلط، وإذا غلط اشرحلي وين الغلط بالضبط بجملتين، بدون ما تعيد الدرس كله.
- إذا جاوبت صح مرتين ورا بعض، صعّب السؤال الجاي. وإذا غلطت، سهّل شوي.
- بالآخر أعطيني نتيجتي، وأكتر نقطتين لازم راجعهن.

ابدأ بأول سؤال.$s$,
  $s$Quiz me on: {{topic}}.

How:
- Ask me {{count}} questions, **one question per message**, and wait for my answer.
- Mix: a definition question, an application question (a problem), and a "why" question.
- After each answer: tell me right or wrong, and if wrong explain exactly where in two sentences, without re-teaching the whole lesson.
- If I get two right in a row, make the next one harder. If I get one wrong, make it a bit easier.
- At the end, give me my score and the two points I most need to review.

Start with the first question.$s$,
  $s$«سؤال واحد بكل رسالة» أهم سطر: بدونه الـ AI بيكبّلك كل الأسئلة مع أجوبتها، وبيضيع الهدف.
الاسترجاع النشط (إنك تحاول تتذكر) من أقوى طرق التثبيت، أقوى بكتير من إعادة القراءة.
تعديل الصعوبة بيخليك دايماً بالمنطقة يلي بتتعلم فيها، لا سهلة ممل ولا صعبة محبطة.
التقرير بالآخر بيقلك وين تصرف وقتك.$s$,
  $s$"One question per message" is the key line: without it the AI dumps all questions with answers, defeating the purpose.
Active recall (trying to remember) is one of the strongest ways to learn, far stronger than re-reading.
Adjusting difficulty keeps you in the zone where learning happens: not boring, not crushing.
The final report tells you where to spend your time.$s$,
  $s$اعطيني أسئلة عن SJF$s$,
  $s$Give me questions about SJF$s$,
  $s$[{"key":"topic","label_ar":"الموضوع","label_en":"Topic","example_ar":"خوارزميات الجدولة SJF و Priority","example_en":"SJF and Priority scheduling algorithms","multiline":false},{"key":"count","label_ar":"عدد الأسئلة","label_en":"Number of questions","example_ar":"8","example_en":"8","multiline":false}]$s$::jsonb, 3
from public.categories c where c.slug = $s$study$s$
on conflict (slug) do update set category_id = excluded.category_id,
  title_ar = excluded.title_ar, title_en = excluded.title_en, description_ar = excluded.description_ar, description_en = excluded.description_en, body_ar = excluded.body_ar, body_en = excluded.body_en, why_ar = excluded.why_ar, why_en = excluded.why_en, before_ar = excluded.before_ar, before_en = excluded.before_en,
  variables = excluded.variables, sort_order = excluded.sort_order;

insert into public.prompts (slug, category_id, title_ar, title_en, description_ar, description_en, body_ar, body_en, why_ar, why_en, before_ar, before_en, variables, sort_order)
select $s$realistic-study-plan$s$, c.id, $s$خطة مذاكرة واقعية لامتحان$s$,
  $s$A realistic exam study plan$s$,
  $s$خطة يوم بيوم مبنية على وقتك الحقيقي ونقاط ضعفك، مع وقت للمراجعة ووقت احتياطي.$s$,
  $s$A day-by-day plan based on your real time and weak spots, with review time and a buffer.$s$,
  $s$ساعدني أعمل خطة مذاكرة لمادة {{subject}}.

وضعي:
- باقي {{days}} يوم للامتحان.
- بقدر ذاكر {{hours}} ساعات باليوم بس.
- المواضيع: {{topics}}.
- أضعف شي عندي: {{weak}}.

بدي:
1. جدول يوم بيوم: الموضوع، وشو بالضبط بعمل (قراءة، حل مسائل، مراجعة).
2. أعطِ نقاط الضعف وقت أكتر، وحطها بأول الخطة مو بآخرها.
3. خلّي آخر يومين للمراجعة وحل امتحانات قديمة بس.
4. حط يوم احتياطي بالنص إذا تأخرت.
5. لا تحط أكتر من {{hours}} ساعات بأي يوم، حتى لو الخطة ما بتكفي. إذا ما بتكفي قلّي شو الشي يلي ممكن أتجاهله بأقل ضرر.$s$,
  $s$Help me build a study plan for {{subject}}.

My situation:
- {{days}} days until the exam.
- I can only study {{hours}} hours a day.
- Topics: {{topics}}.
- My weakest areas: {{weak}}.

I want:
1. A day-by-day table: topic, and exactly what I'll do (reading, solving problems, review).
2. More time for weak areas, placed early in the plan, not at the end.
3. The last two days only for review and past exams.
4. A buffer day in the middle in case I fall behind.
5. Never more than {{hours}} hours on any day, even if it isn't enough. If it isn't, tell me what I can skip with the least damage.$s$,
  $s$القيود الحقيقية (وقتك، شغلك) بتطلع خطة بتقدر تمشي عليها، مو خطة مثالية بتتركها تاني يوم.
وضع نقاط الضعف بالأول بيعطيك وقت تكرر عليها قبل الامتحان.
اليوم الاحتياطي بيعترف إنه الحياة بتصير، فما بتنهار الخطة من أول تأخير.
آخر سطر بيمنع الـ AI يجاملك: إذا الوقت ما بيكفي، بدك تعرف هلق مو ليلة الامتحان.$s$,
  $s$Real constraints (your time, your job) produce a plan you can actually follow, not an ideal one you abandon on day two.
Putting weak spots first gives you time to revisit them before the exam.
A buffer day admits that life happens, so the plan doesn't collapse at the first delay.
The last line stops the AI from flattering you: if time isn't enough, you want to know now, not the night before.$s$,
  $s$اعملي خطة دراسة$s$,
  $s$Make me a study plan$s$,
  $s$[{"key":"subject","label_ar":"المادة","label_en":"Subject","example_ar":"برمجة 2","example_en":"Programming 2","multiline":false},{"key":"days","label_ar":"كم يوم باقي","label_en":"Days left","example_ar":"10","example_en":"10","multiline":false},{"key":"hours","label_ar":"ساعات المذاكرة باليوم","label_en":"Study hours per day","example_ar":"3 (بشتغل الصبح)","example_en":"3 (I work mornings)","multiline":false},{"key":"topics","label_ar":"مواضيع المادة","label_en":"Topics","example_ar":"الأصناف والوراثة، المصفوفات، القوائم المترابطة، العودية","example_en":"Classes & inheritance, arrays, linked lists, recursion","multiline":false},{"key":"weak","label_ar":"نقاط ضعفك","label_en":"Weak spots","example_ar":"العودية والقوائم المترابطة","example_en":"Recursion and linked lists","multiline":false}]$s$::jsonb, 4
from public.categories c where c.slug = $s$study$s$
on conflict (slug) do update set category_id = excluded.category_id,
  title_ar = excluded.title_ar, title_en = excluded.title_en, description_ar = excluded.description_ar, description_en = excluded.description_en, body_ar = excluded.body_ar, body_en = excluded.body_en, why_ar = excluded.why_ar, why_en = excluded.why_en, before_ar = excluded.before_ar, before_en = excluded.before_en,
  variables = excluded.variables, sort_order = excluded.sort_order;

insert into public.prompts (slug, category_id, title_ar, title_en, description_ar, description_en, body_ar, body_en, why_ar, why_en, before_ar, before_en, variables, sort_order)
select $s$explain-code-line-by-line$s$, c.id, $s$اشرحلي هالكود، لا تعدّله$s$,
  $s$Explain this code, don't change it$s$,
  $s$لتفهم كود لقيته أو كتبه الـ AI قبل ما تستخدمه. الهدف تفهم، مو تنسخ.$s$,
  $s$Understand code you found (or the AI wrote) before you use it. The goal is understanding, not copying.$s$,
  $s$أنا بتعلم {{language}}، ومستواي: {{level}}.
اشرحلي الكود يلي تحت. **لا تعدّله ولا تكتب نسخة أحسن**، بدي افهمه متل ما هو.

1. شو بيعمل الكود ككل بجملة وحدة.
2. اشرح كل سطر أو كل مجموعة أسطر مترابطة: شو بيعمل، و**ليش** مكتوب هيك.
3. إذا في مفهوم أساسي لازم أعرفه (متل closure أو dependency array)، اشرحه بفقرة قصيرة.
4. قلّي شو بيصير إذا غيّرت أو حذفت أهم سطر فيه.
5. أعطيني تمرين صغير: تعديل بسيط أعمله بإيدي لأتأكد إني فهمت.

```
{{code}}
```$s$,
  $s$I'm learning {{language}}, and my level is: {{level}}.
Explain the code below. **Don't modify it or write a better version**; I want to understand it as it is.

1. What the code does overall, in one sentence.
2. Explain each line or group of related lines: what it does and **why** it's written that way.
3. If there's a core concept I need (like closures or a dependency array), explain it in a short paragraph.
4. Tell me what happens if I change or delete the most important line.
5. Give me a small exercise: a simple change I make by hand to confirm I understood.

```
{{code}}
```$s$,
  $s$«لا تعدّله» بتمنع الـ AI من عادته إنه يعيد كتابة كل شي، فبتضل مركّز على الفهم.
سؤال «ليش مكتوب هيك» هو الفرق بين مبرمج بيفهم ومبرمج بينسخ.
سؤال «شو بيصير إذا حذفت السطر» بيبني فهم للعلاقات بين أجزاء الكود.
التمرين بالآخر بيخليك تكتب بإيدك، وهون بيصير التعلم الحقيقي.$s$,
  $s$"Don't modify it" stops the AI's habit of rewriting everything, so the focus stays on understanding.
Asking "why is it written this way" is the difference between a developer who understands and one who copies.
"What happens if I delete this line" builds a sense of how the pieces relate.
The exercise makes you type with your own hands, which is where learning actually happens.$s$,
  $s$شو بيعمل هالكود$s$,
  $s$What does this code do$s$,
  $s$[{"key":"language","label_ar":"اللغة أو التقنية","label_en":"Language / tech","example_ar":"React مع TypeScript","example_en":"React with TypeScript","multiline":false},{"key":"level","label_ar":"مستواك","label_en":"Your level","example_ar":"مبتدئ، بعرف أساسيات JavaScript","example_en":"Beginner, I know JavaScript basics","multiline":false},{"key":"code","label_ar":"الكود","label_en":"Code","example_ar":"const [count, setCount] = useState(0);\nuseEffect(() => { document.title = `${count}`; }, [count]);","example_en":"const [count, setCount] = useState(0);\nuseEffect(() => { document.title = `${count}`; }, [count]);","multiline":true}]$s$::jsonb, 5
from public.categories c where c.slug = $s$coding$s$
on conflict (slug) do update set category_id = excluded.category_id,
  title_ar = excluded.title_ar, title_en = excluded.title_en, description_ar = excluded.description_ar, description_en = excluded.description_en, body_ar = excluded.body_ar, body_en = excluded.body_en, why_ar = excluded.why_ar, why_en = excluded.why_en, before_ar = excluded.before_ar, before_en = excluded.before_en,
  variables = excluded.variables, sort_order = excluded.sort_order;

insert into public.prompts (slug, category_id, title_ar, title_en, description_ar, description_en, body_ar, body_en, why_ar, why_en, before_ar, before_en, variables, sort_order)
select $s$debug-with-hints$s$, c.id, $s$ساعدني لاقي الخطأ بتلميحات$s$,
  $s$Help me find the bug with hints$s$,
  $s$الـ AI بيوجّهك بأسئلة وتلميحات لحتى تلاقي الخطأ بنفسك، فبتتعلم تـ debug.$s$,
  $s$The AI guides you with questions and hints so you find the bug yourself and learn to debug.$s$,
  $s$عندي مشكلة بكود {{language}}، وبدي **اتعلم** لاقيها بنفسي.

المفروض: {{expected}}
يلي عم يصير: {{actual}}

القواعد:
- **لا تعطيني الحل مباشرة.**
- ابدأ بسؤال أو تلميح بيوجهني للمنطقة الصح.
- إذا ما لقيته، أعطيني تلميح أوضح، وهيك لـ 3 تلميحات.
- اقترح شي أعمله لأفحص (متل console.log بمكان معين، أو أفتح تبويب معين بأدوات المتصفح).
- بس إذا طلبت أنا «اعطيني الحل»، اشرح الخطأ وسببه والحل.
- بالآخر قلّي كيف بتجنب هالنوع من الأخطاء بالمستقبل.

```
{{code}}
```$s$,
  $s$I have a problem in my {{language}} code, and I want to **learn** to find it myself.

Expected: {{expected}}
Actual: {{actual}}

Rules:
- **Don't give me the fix directly.**
- Start with a question or hint that points me to the right area.
- If I don't find it, give a clearer hint, up to 3 hints.
- Suggest something I can do to check (like a console.log in a specific spot, or a specific tab in the browser dev tools).
- Only when I say "give me the solution", explain the bug, its cause, and the fix.
- Finally, tell me how to avoid this kind of bug in the future.

```
{{code}}
```$s$,
  $s$الـ debugging مهارة أهم من حفظ الحلول، وبتتعلمها بس إذا حاولت بنفسك.
التلميحات المتدرجة بتعطيك أقل مساعدة لازمة، فبتضل إنت يلي عم تفكر.
وصف «المفروض» و«يلي عم يصير» بيعطي الـ AI السياق يلي بيحتاجه أي مبرمج ليساعدك.
اقتراح أدوات الفحص بيعلمك طريقة تفكير بتستخدمها بكل مشكلة جاية.$s$,
  $s$Debugging is a more important skill than memorizing fixes, and you only learn it by trying yourself.
Graduated hints give you the least help necessary, so you stay the one doing the thinking.
Describing "expected" vs "actual" gives the AI the context any developer needs to help.
Suggesting inspection tools teaches you a way of thinking you'll reuse on every future problem.$s$,
  $s$صلحلي هالكود ما عم يشتغل$s$,
  $s$Fix this code it's not working$s$,
  $s$[{"key":"language","label_ar":"اللغة أو التقنية","label_en":"Language / tech","example_ar":"Next.js","example_en":"Next.js","multiline":false},{"key":"expected","label_ar":"شو المفروض يصير","label_en":"What should happen","example_ar":"لما اكبس الزر الرقم بيزيد","example_en":"The number increases when I click the button","multiline":false},{"key":"actual","label_ar":"شو عم يصير","label_en":"What actually happens","example_ar":"ما بيصير شي، وما في أي خطأ بالـ console","example_en":"Nothing happens and there is no error in the console","multiline":false},{"key":"code","label_ar":"الكود","label_en":"Code","example_ar":"(الصق الكود هون...)","example_en":"(Paste the code here...)","multiline":true}]$s$::jsonb, 6
from public.categories c where c.slug = $s$coding$s$
on conflict (slug) do update set category_id = excluded.category_id,
  title_ar = excluded.title_ar, title_en = excluded.title_en, description_ar = excluded.description_ar, description_en = excluded.description_en, body_ar = excluded.body_ar, body_en = excluded.body_en, why_ar = excluded.why_ar, why_en = excluded.why_en, before_ar = excluded.before_ar, before_en = excluded.before_en,
  variables = excluded.variables, sort_order = excluded.sort_order;

insert into public.prompts (slug, category_id, title_ar, title_en, description_ar, description_en, body_ar, body_en, why_ar, why_en, before_ar, before_en, variables, sort_order)
select $s$senior-code-review$s$, c.id, $s$مراجعة كود متل مبرمج خبير$s$,
  $s$Code review like a senior developer$s$,
  $s$ملاحظات مرتبة حسب الأهمية مع شرح السبب، مشان تحسّن كودك وتفهم ليش.$s$,
  $s$Feedback ranked by importance with the reasoning, so you improve your code and understand why.$s$,
  $s$تصرّف كمبرمج خبير بـ {{language}} عم يراجع كود مبرمج مبتدئ بفريقه.
السياق: {{context}}

رتّب ملاحظاتك هيك:
1. 🔴 مشاكل لازم تنحل (أخطاء، أو أمان، أو شي رح ينكسر).
2. 🟡 تحسينات مهمة (قابلية القراءة، أو الأداء، أو الوصولية accessibility).
3. 🟢 شغلات منيحة بالكود لازم ضل اعملها.

لكل ملاحظة: وين بالضبط، وشو المشكلة، و**ليش** هي مشكلة، ووجّهني للحل بدون ما تكتب الملف كامل من جديد. كود قصير للتوضيح مسموح.
إذا ما في مشاكل حقيقية بقسم، قول هيك وما تخترع ملاحظات.

```
{{code}}
```$s$,
  $s$Act as a senior {{language}} developer reviewing code from a junior on your team.
Context: {{context}}

Organize your feedback like this:
1. 🔴 Must fix (bugs, security, things that will break).
2. 🟡 Important improvements (readability, performance, accessibility).
3. 🟢 Good things in the code I should keep doing.

For each point: exactly where, what the problem is, **why** it's a problem, and point me toward the fix without rewriting the whole file. Short snippets to illustrate are fine.
If a section has no real issues, say so instead of inventing feedback.

```
{{code}}
```$s$,
  $s$تحديد الدور (خبير عم يراجع لمبتدئ) بيضبط النبرة والعمق.
الترتيب حسب الأهمية بيقلك شو تصلّح أول، بدل قائمة طويلة كلها بنفس الوزن.
قسم «الشغلات المنيحة» بيعلمك شو الصح لتكرره، مو بس شو الغلط.
«ما تخترع ملاحظات» بيمنع الـ AI من إنه يلاقي مشاكل وهمية بس ليبين مفيد.$s$,
  $s$Setting the role (senior reviewing a junior) calibrates tone and depth.
Ranking by importance tells you what to fix first, instead of a long list where everything weighs the same.
The "good things" section teaches you what's right so you repeat it, not only what's wrong.
"Don't invent feedback" stops the AI from finding imaginary problems just to look useful.$s$,
  $s$شو رأيك بهالكود$s$,
  $s$What do you think of this code$s$,
  $s$[{"key":"language","label_ar":"اللغة أو التقنية","label_en":"Language / tech","example_ar":"React + Tailwind","example_en":"React + Tailwind","multiline":false},{"key":"context","label_ar":"شو بيعمل الكود ووين بينستخدم","label_en":"What the code does and where","example_ar":"فورم تواصل بموقع عقارات، رح ينشر لزبائن حقيقيين","example_en":"A contact form on a real-estate site, going to real users","multiline":false},{"key":"code","label_ar":"الكود","label_en":"Code","example_ar":"(الصق الكود هون...)","example_en":"(Paste the code here...)","multiline":true}]$s$::jsonb, 7
from public.categories c where c.slug = $s$coding$s$
on conflict (slug) do update set category_id = excluded.category_id,
  title_ar = excluded.title_ar, title_en = excluded.title_en, description_ar = excluded.description_ar, description_en = excluded.description_en, body_ar = excluded.body_ar, body_en = excluded.body_en, why_ar = excluded.why_ar, why_en = excluded.why_en, before_ar = excluded.before_ar, before_en = excluded.before_en,
  variables = excluded.variables, sort_order = excluded.sort_order;

insert into public.prompts (slug, category_id, title_ar, title_en, description_ar, description_en, body_ar, body_en, why_ar, why_en, before_ar, before_en, variables, sort_order)
select $s$project-based-learning-roadmap$s$, c.id, $s$خريطة تعلّم تقنية بالمشاريع$s$,
  $s$A project-based roadmap to learn a technology$s$,
  $s$خطة تعلم مبنية على مشاريع صغيرة متصاعدة، مع مصادر رسمية، ومعيار واضح لكل مرحلة.$s$,
  $s$A learning plan built on small escalating projects, with official sources and a clear checkpoint for each stage.$s$,
  $s$بدي اتعلم {{tech}}.
يلي بعرفه: {{current}}
وقتي: {{hours}} ساعات بالأسبوع.
هدفي: {{goal}}

اعملي خريطة تعلم مبنية على **مشاريع صغيرة**، كل مشروع أصعب من يلي قبله:
- لكل مرحلة: شو المفاهيم الجديدة، والمشروع الصغير يلي بيطبقها، وكم أسبوع تقريباً.
- لكل مرحلة «معيار نجاح»: شي لازم اقدر اعمله لحالي بدون مساعدة قبل ما انتقل.
- وجّهني للتوثيق الرسمي كمصدر أساسي، وسمّي القسم بدل ما تخترع روابط.
- قلّي شو **ما** لازم اتعلم هلق لأنه بيشتت.
- ذكّرني إن أسماء الإصدارات والأدوات بتتغير، وإنه لازم اتأكد من التوثيق الحالي.$s$,
  $s$I want to learn {{tech}}.
What I know: {{current}}
My time: {{hours}} hours a week.
My goal: {{goal}}

Build me a roadmap based on **small projects**, each harder than the last:
- For each stage: the new concepts, the small project that applies them, and roughly how many weeks.
- For each stage a "success check": something I must be able to do alone, without help, before moving on.
- Point me to the official docs as the main source, naming the section instead of inventing links.
- Tell me what I should **not** learn yet because it's a distraction.
- Remind me that versions and tool names change, and that I should check the current docs.$s$,
  $s$المشاريع الصغيرة بتعلم أحسن من الكورسات الطويلة، لأنك بتواجه مشاكل حقيقية.
«معيار النجاح» بيمنعك تنتقل وإنت لسا ما فهمت، وهي أكبر غلطة بالتعلم الذاتي.
طلب أسماء الأقسام بدل الروابط بيحميك من روابط مخترعة (الـ AI أحياناً بيألّفها).
قائمة «شو ما تتعلم» بتوفرلك أسابيع ضايعة بأدوات ما بتحتاجها هلق.$s$,
  $s$Small projects teach better than long courses because you hit real problems.
The "success check" stops you moving on before you understand, the biggest mistake in self-learning.
Asking for section names instead of links protects you from invented URLs (AI sometimes makes them up).
The "don't learn yet" list saves you weeks on tools you don't need now.$s$,
  $s$كيف بتعلم Supabase$s$,
  $s$How do I learn Supabase$s$,
  $s$[{"key":"tech","label_ar":"التقنية","label_en":"Technology","example_ar":"Supabase مع Next.js","example_en":"Supabase with Next.js","multiline":false},{"key":"current","label_ar":"شو بتعرف هلق","label_en":"What you know now","example_ar":"React وTypeScript وTailwind، وما اشتغلت على باك إند قبل","example_en":"React, TypeScript and Tailwind; no backend experience","multiline":false},{"key":"hours","label_ar":"ساعات بالأسبوع","label_en":"Hours per week","example_ar":"8","example_en":"8","multiline":false},{"key":"goal","label_ar":"الهدف","label_en":"Goal","example_ar":"أبني موقع فيه تسجيل دخول وقاعدة بيانات لحالي","example_en":"Build a site with auth and a database on my own","multiline":false}]$s$::jsonb, 8
from public.categories c where c.slug = $s$coding$s$
on conflict (slug) do update set category_id = excluded.category_id,
  title_ar = excluded.title_ar, title_en = excluded.title_en, description_ar = excluded.description_ar, description_en = excluded.description_en, body_ar = excluded.body_ar, body_en = excluded.body_en, why_ar = excluded.why_ar, why_en = excluded.why_en, before_ar = excluded.before_ar, before_en = excluded.before_en,
  variables = excluded.variables, sort_order = excluded.sort_order;

insert into public.prompts (slug, category_id, title_ar, title_en, description_ar, description_en, body_ar, body_en, why_ar, why_en, before_ar, before_en, variables, sort_order)
select $s$cv-tasks-to-achievements$s$, c.id, $s$حوّل مهامك لإنجازات بالسيرة الذاتية$s$,
  $s$Turn your tasks into CV achievements$s$,
  $s$بدل «كنت مسؤول عن...»، جمل بتبين أثر شغلك، وبدون أرقام مخترعة.$s$,
  $s$Instead of "responsible for...", lines that show your impact, with no invented numbers.$s$,
  $s$ساعدني اكتب قسم الخبرة بسيرتي الذاتية.
وظيفتي كانت: {{role}}
عم قدّم على: {{target}}

يلي كنت اعمله:
{{tasks}}

القواعد:
- حوّل كل مهمة لجملة بتبدأ بفعل قوي، وبتوضح الأثر أو النتيجة.
- **لا تخترع أرقام أو نسب.** إذا جملة بتصير أقوى برقم، حط [رقم؟] واسألني عنه.
- ركّز على المهارات يلي بتهم وظيفة {{target}} (متل حل المشاكل، أو التعامل مع الزباين، أو التنظيم، أو الأدوات التقنية).
- أعطيني 4 جمل كحد أقصى، مرتبة من الأقوى.
- بالآخر قلّي إذا في مهمة الأحسن ما انحطها لأنها ما بتخدم هالوظيفة.$s$,
  $s$Help me write the experience section of my CV.
My role was: {{role}}
I'm applying for: {{target}}

What I did:
{{tasks}}

Rules:
- Turn each task into a line starting with a strong verb that shows the impact or result.
- **Don't invent numbers or percentages.** If a line would be stronger with a number, write [number?] and ask me.
- Focus on skills that matter for {{target}} (problem solving, dealing with customers, organization, technical tools).
- At most 4 lines, ordered strongest first.
- Finally, tell me if any task is better left out because it doesn't serve this job.$s$,
  $s$الـ AI بيحب يحط أرقام مثيرة («زادت المبيعات 40%»). منع الاختراع بيحميك من كذبة بمقابلة الشغل.
ربط الخبرة بالوظيفة المستهدفة بيحوّل شغل «مو متعلق» لدليل على مهارات بتنفع.
حد الـ 4 جمل بيجبر على اختيار الأقوى، والسيرة القصيرة بتنقرا أكتر.
سؤال «شو انحذف» مهم متل «شو انضاف».$s$,
  $s$AI loves dramatic numbers ("increased sales 40%"). Banning invention protects you from a lie in the interview.
Tying experience to the target role turns "unrelated" work into evidence of useful skills.
The 4-line cap forces picking the strongest; short CVs get read.
"What to cut" matters as much as "what to add".$s$,
  $s$حسّنلي السيرة الذاتية$s$,
  $s$Improve my CV$s$,
  $s$[{"key":"role","label_ar":"الوظيفة","label_en":"Role","example_ar":"موظف مبيعات وصيانة بمحل قطع إلكترونية","example_en":"Sales and repair staff at an electronics parts store","multiline":false},{"key":"target","label_ar":"الوظيفة يلي عم تقدم عليها","label_en":"Job you're applying for","example_ar":"مطور فرونت إند مبتدئ","example_en":"Junior front-end developer","multiline":false},{"key":"tasks","label_ar":"شو كنت تعمل (بكلامك)","label_en":"What you did (in your words)","example_ar":"بستقبل الزباين، وبصلح موبايلات، وعملت شيت Excel للمخزون، وبرد على رسايل الصفحة","example_en":"Served customers, repaired phones, built an Excel sheet for inventory, answered page messages","multiline":true}]$s$::jsonb, 9
from public.categories c where c.slug = $s$career$s$
on conflict (slug) do update set category_id = excluded.category_id,
  title_ar = excluded.title_ar, title_en = excluded.title_en, description_ar = excluded.description_ar, description_en = excluded.description_en, body_ar = excluded.body_ar, body_en = excluded.body_en, why_ar = excluded.why_ar, why_en = excluded.why_en, before_ar = excluded.before_ar, before_en = excluded.before_en,
  variables = excluded.variables, sort_order = excluded.sort_order;

insert into public.prompts (slug, category_id, title_ar, title_en, description_ar, description_en, body_ar, body_en, why_ar, why_en, before_ar, before_en, variables, sort_order)
select $s$mock-interview$s$, c.id, $s$محاكاة مقابلة شغل$s$,
  $s$Mock job interview$s$,
  $s$مقابلة تدريبية سؤال سؤال، مع تقييم صريح لكل جواب، وكيف بتحسنه.$s$,
  $s$A practice interview one question at a time, with honest feedback on each answer and how to improve it.$s$,
  $s$اعمل معي محاكاة مقابلة شغل.
الوظيفة: {{role}}
الشركة: {{company}}
خلفيتي: {{background}}

الطريقة:
- إنت المقابِل. اسألني **سؤال واحد** واستنى جوابي.
- نوّع: سؤال عني، وسؤالين تقنيين على مستوى الوظيفة، وسؤال سلوكي («احكيلي عن مرة...»)، وسؤال عن مشروع من مشاريعي.
- بعد كل جواب أعطيني تقييم صريح من 10، وشو كان منيح، وشو كان ناقص، وكيف ممكن يكون جواب أقوى بنقاط مختصرة. ما تكتبلي الجواب كامل.
- بعد 6 أسئلة أعطيني تقييم عام، وأهم 3 شغلات لازم اشتغل عليها قبل مقابلة حقيقية.

ابدأ بالترحيب وأول سؤال.$s$,
  $s$Run a mock job interview with me.
Role: {{role}}
Company: {{company}}
My background: {{background}}

How:
- You're the interviewer. Ask **one question** and wait for my answer.
- Mix: a question about me, two technical questions at the role's level, a behavioral one ("tell me about a time..."), and one about one of my projects.
- After each answer give me an honest score out of 10, what was good, what was missing, and how a stronger answer would look, in short points. Don't write the full answer for me.
- After 6 questions give me an overall assessment and the top 3 things to work on before a real interview.

Start with a greeting and the first question.$s$,
  $s$التدريب بصوت عالي (أو بالكتابة) قبل المقابلة بيخفف التوتر، وبيكشف الأجوبة الضعيفة.
تحديد الوظيفة ونوع الشركة بيخلي الأسئلة واقعية، مو أسئلة عامة من الإنترنت.
«تقييم صريح» بيطلب من الـ AI ما يجاملك. المجاملة هون بتضرك بالمقابلة الحقيقية.
«ما تكتبلي الجواب» بتخليك تبني أجوبتك بكلامك، والمقابِل بيحس إذا الجواب محفوظ.$s$,
  $s$Practicing out loud (or in writing) before an interview reduces stress and exposes weak answers.
Specifying the role and company type makes the questions realistic, not generic internet lists.
"Honest score" asks the AI not to flatter you; flattery here hurts you in the real interview.
"Don't write my answer" makes you build answers in your own words; interviewers can tell when an answer is memorized.$s$,
  $s$شو الأسئلة يلي بتنسأل بمقابلة فرونت إند$s$,
  $s$What questions are asked in a front-end interview$s$,
  $s$[{"key":"role","label_ar":"الوظيفة","label_en":"Role","example_ar":"مطور فرونت إند مبتدئ (React)","example_en":"Junior front-end developer (React)","multiline":false},{"key":"company","label_ar":"نوع الشركة","label_en":"Company type","example_ar":"شركة برمجيات صغيرة بتعمل مواقع لزباين","example_en":"Small agency building websites for clients","multiline":false},{"key":"background","label_ar":"خلفيتك باختصار","label_en":"Your background","example_ar":"طالب تقانة معلومات، عندي 3 مشاريع على GitHub","example_en":"IT student with 3 projects on GitHub","multiline":false}]$s$::jsonb, 10
from public.categories c where c.slug = $s$career$s$
on conflict (slug) do update set category_id = excluded.category_id,
  title_ar = excluded.title_ar, title_en = excluded.title_en, description_ar = excluded.description_ar, description_en = excluded.description_en, body_ar = excluded.body_ar, body_en = excluded.body_en, why_ar = excluded.why_ar, why_en = excluded.why_en, before_ar = excluded.before_ar, before_en = excluded.before_en,
  variables = excluded.variables, sort_order = excluded.sort_order;

insert into public.prompts (slug, category_id, title_ar, title_en, description_ar, description_en, body_ar, body_en, why_ar, why_en, before_ar, before_en, variables, sort_order)
select $s$professional-email$s$, c.id, $s$إيميل احترافي بنبرة مضبوطة$s$,
  $s$A professional email with the right tone$s$,
  $s$إيميل واضح ومختصر بالنبرة المناسبة، بنسختين لتختار.$s$,
  $s$A clear, concise email in the right tone, in two versions to choose from.$s$,
  $s$اكتبلي إيميل.
لـ: {{to}}
الهدف: {{goal}}
النبرة: {{tone}}

النقاط يلي لازم تنذكر:
{{points}}

القواعد:
- عنوان (Subject) واضح بيقول الموضوع.
- الطلب نفسه بأول فقرة، مو بالآخر.
- مختصر: ما يزيد عن 120 كلمة.
- بدون مبالغة بالاعتذار أو المجاملة.
- اعطيني نسختين: وحدة أرسمية شوي ووحدة ألطف شوي، وقلّي الفرق بيناتهن بسطر.$s$,
  $s$Write me an email.
To: {{to}}
Goal: {{goal}}
Tone: {{tone}}

Points to include:
{{points}}

Rules:
- A clear subject line that states the topic.
- The request itself in the first paragraph, not at the end.
- Short: no more than 120 words.
- No excessive apologizing or flattery.
- Give me two versions, one slightly more formal and one slightly warmer, and tell me the difference in one line.$s$,
  $s$تحديد المستلم والنبرة هو نص الشغل. نفس الطلب بينكتب بشكل مختلف للدكتور وللمدير وللصاحب.
«الطلب بأول فقرة» بيحترم وقت القارئ، وبيزيد فرصة إنه ينقرا ويتنفذ.
حد الكلمات بيمنع الحشو يلي الـ AI بيحبه.
نسختين بتعطيك خيار، وبتعلمك كيف النبرة بتتغير بكلمات صغيرة.$s$,
  $s$Specifying the recipient and tone is half the work; the same request reads differently to a professor, a manager or a friend.
"Request in the first paragraph" respects the reader's time and raises the chance it gets read and acted on.
A word limit stops the padding AI loves.
Two versions give you a choice and teach you how tone shifts with small word changes.$s$,
  $s$اكتب ايميل للدكتور اطلب تمديد$s$,
  $s$Write an email to my professor asking for an extension$s$,
  $s$[{"key":"to","label_ar":"لمين","label_en":"To whom","example_ar":"دكتور المادة","example_en":"My course professor","multiline":false},{"key":"goal","label_ar":"شو بدك توصل","label_en":"What you want","example_ar":"أطلب تمديد يومين لتسليم الوظيفة","example_en":"Ask for a two-day extension on the assignment","multiline":false},{"key":"points","label_ar":"النقاط يلي لازم تنذكر","label_en":"Points to include","example_ar":"النت قطع عندي يومين، خلصت 80% من الشغل، بقدر ابعت يلي خلصته هلق","example_en":"My internet was down for two days, I've finished 80%, I can send what I have now","multiline":true},{"key":"tone","label_ar":"النبرة","label_en":"Tone","example_ar":"رسمية ومحترمة بس مو مبالغ فيها","example_en":"Formal and respectful, not over the top","multiline":false}]$s$::jsonb, 11
from public.categories c where c.slug = $s$career$s$
on conflict (slug) do update set category_id = excluded.category_id,
  title_ar = excluded.title_ar, title_en = excluded.title_en, description_ar = excluded.description_ar, description_en = excluded.description_en, body_ar = excluded.body_ar, body_en = excluded.body_en, why_ar = excluded.why_ar, why_en = excluded.why_en, before_ar = excluded.before_ar, before_en = excluded.before_en,
  variables = excluded.variables, sort_order = excluded.sort_order;

insert into public.prompts (slug, category_id, title_ar, title_en, description_ar, description_en, body_ar, body_en, why_ar, why_en, before_ar, before_en, variables, sort_order)
select $s$linkedin-project-post$s$, c.id, $s$منشور LinkedIn عن مشروعك$s$,
  $s$A LinkedIn post about your project$s$,
  $s$منشور بيحكي شو تعلمت وكيف حليت مشكلة، مو بس «خلصت مشروع». بصوتك إنت.$s$,
  $s$A post about what you learned and how you solved a problem, not just "I finished a project". In your own voice.$s$,
  $s$ساعدني اكتب منشور LinkedIn عن مشروعي.
المشروع: {{project}}
أصعب مشكلة وكيف حليتها: {{challenge}}
الجمهور: {{audience}}

القواعد:
- أول سطر لازم يشد، بس بدون مبالغة ولا «🚀 فخور جداً أعلن...».
- ركّز على المشكلة والحل وشو تعلمت. هاد يلي بيهم يلي عم يوظّف.
- اشرح الفكرة التقنية ببساطة، بحيث حتى غير المبرمج يفهمها.
- 150 لـ 200 كلمة، وفقرات قصيرة.
- بالآخر سؤال للقراء بيفتح نقاش، وما يزيد عن 3 هاشتاغات.
- خليه يبين إني أنا كاتبه: بسيط وصادق، مو لغة تسويقية.$s$,
  $s$Help me write a LinkedIn post about my project.
Project: {{project}}
Hardest problem and how I solved it: {{challenge}}
Audience: {{audience}}

Rules:
- The first line must hook, but no hype and no "🚀 Thrilled to announce...".
- Focus on the problem, the solution, and what I learned; that's what hiring managers care about.
- Explain the technical idea simply enough for a non-developer.
- 150 to 200 words, short paragraphs.
- End with a question that invites discussion, and no more than 3 hashtags.
- Make it sound like me: simple and honest, not marketing speak.$s$,
  $s$منشور «خلصت مشروع» ما بيميزك. منشور «واجهت هالمشكلة وحليتها هيك» بيثبت إنك بتفكر.
منع العبارات المستهلكة بيخلي المنشور يبين إنه من إنسان حقيقي.
تحديد الجمهور بيخلي الـ AI يختار شو يبرز (الحل التقني لشركات التوظيف).
السؤال بالآخر بيجيب تفاعل، والتفاعل بيوصّل المنشور لناس أكتر.$s$,
  $s$"I finished a project" doesn't set you apart; "I hit this problem and solved it this way" proves you think.
Banning clichés makes the post read like a real person wrote it.
Naming the audience lets the AI choose what to highlight (the technical solution, for hiring).
A closing question drives engagement, which shows the post to more people.$s$,
  $s$اكتبلي بوست لينكدان عن مشروعي$s$,
  $s$Write a LinkedIn post about my project$s$,
  $s$[{"key":"project","label_ar":"المشروع","label_en":"Project","example_ar":"موقع تعليمي عن الذكاء الاصطناعي بـ Next.js وSupabase","example_en":"An educational AI site with Next.js and Supabase","multiline":false},{"key":"challenge","label_ar":"أصعب مشكلة واجهتك وكيف حليتها","label_en":"Hardest problem and how you solved it","example_ar":"كيف أمنع المستخدم يتجاوز الحد اليومي إذا بعت طلبات كتير بنفس اللحظة. حليتها بقفل بقاعدة البيانات","example_en":"Stopping users from bypassing the daily limit by sending many requests at once. Solved it with a database lock","multiline":true},{"key":"audience","label_ar":"مين بدك يقرا","label_en":"Who should read it","example_ar":"شركات بتدور على مطورين مبتدئين","example_en":"Companies hiring junior developers","multiline":false}]$s$::jsonb, 12
from public.categories c where c.slug = $s$career$s$
on conflict (slug) do update set category_id = excluded.category_id,
  title_ar = excluded.title_ar, title_en = excluded.title_en, description_ar = excluded.description_ar, description_en = excluded.description_en, body_ar = excluded.body_ar, body_en = excluded.body_en, why_ar = excluded.why_ar, why_en = excluded.why_en, before_ar = excluded.before_ar, before_en = excluded.before_en,
  variables = excluded.variables, sort_order = excluded.sort_order;

insert into public.prompts (slug, category_id, title_ar, title_en, description_ar, description_en, body_ar, body_en, why_ar, why_en, before_ar, before_en, variables, sort_order)
select $s$product-description$s$, c.id, $s$وصف منتج بيبيع$s$,
  $s$A product description that sells$s$,
  $s$وصف بيحكي عن فايدة الزبون مو بس المواصفات، بنسخة للمتجر ونسخة لإنستغرام.$s$,
  $s$A description that speaks to the customer's benefit, not just specs, in a store version and an Instagram version.$s$,
  $s$اكتبلي وصف منتج لمحل صغير.
المنتج: {{product}}
الزبون: {{customer}}
المواصفات (استخدم هدول بس، ولا تضيف شي من عندك):
{{features}}
المحل: {{shop}}

بدي:
1. **نسخة للمتجر:** عنوان، وجملة عن المشكلة يلي بيحلها، و3 نقاط فوائد (كل فايدة مربوطة بمواصفة)، وسطر الكفالة.
2. **نسخة إنستغرام:** 3 لـ 4 أسطر بلهجة قريبة من الناس، مع دعوة للتواصل وإيموجي خفيف.
- ما تستخدم عبارات متل «الأفضل بالسوق» أو «لا مثيل له».$s$,
  $s$Write a product description for a small shop.
Product: {{product}}
Customer: {{customer}}
Specs (use only these, don't add anything):
{{features}}
Shop: {{shop}}

I want:
1. **Store version:** a title, one line on the problem it solves, 3 benefit bullets (each tied to a spec), and the warranty line.
2. **Instagram version:** 3–4 casual, friendly lines with a call to contact and light emoji.
- Don't use phrases like "best on the market" or "unmatched".$s$,
  $s$الزبون ما بيشتري «25 واط». بيشتري «موبايلك بيرجع يشتغل قبل ما تطلع من الكافيه». ربط المواصفة بالفايدة هو سر الوصف المقنع.
«استخدم هدول بس» بيمنع الـ AI يضيف مواصفات مو موجودة، فبتتجنب مشكلة مع زبون.
تحديد الزبون بيغير اللغة والأمثلة.
نسختين لمنصتين لأن كل منصة إلها طريقة قراءة.$s$,
  $s$Customers don't buy "25W"; they buy "your phone is alive again before you leave the café". Tying specs to benefits is what makes copy persuasive.
"Use only these" stops the AI adding specs that don't exist, which avoids trouble with customers.
Naming the customer changes the language and examples.
Two versions for two platforms, because each is read differently.$s$,
  $s$اكتب وصف لشاحن$s$,
  $s$Write a description for a charger$s$,
  $s$[{"key":"product","label_ar":"المنتج","label_en":"Product","example_ar":"شاحن سريع 25 واط مع كبل Type-C","example_en":"25W fast charger with a Type-C cable","multiline":false},{"key":"customer","label_ar":"مين الزبون","label_en":"Who buys it","example_ar":"طلاب وموظفين بيقضوا اليوم برا البيت","example_en":"Students and employees out of the house all day","multiline":false},{"key":"features","label_ar":"المواصفات الحقيقية","label_en":"Real specs","example_ar":"25 واط، بيشحن من 0 لـ 50% بنص ساعة، حماية من الحرارة، كفالة 6 شهور","example_en":"25W, 0–50% in 30 minutes, overheat protection, 6-month warranty","multiline":true},{"key":"shop","label_ar":"اسم المحل والمدينة","label_en":"Shop name and city","example_ar":"(اسم محلك)، اللاذقية","example_en":"(your shop), Latakia","multiline":false}]$s$::jsonb, 13
from public.categories c where c.slug = $s$business$s$
on conflict (slug) do update set category_id = excluded.category_id,
  title_ar = excluded.title_ar, title_en = excluded.title_en, description_ar = excluded.description_ar, description_en = excluded.description_en, body_ar = excluded.body_ar, body_en = excluded.body_en, why_ar = excluded.why_ar, why_en = excluded.why_en, before_ar = excluded.before_ar, before_en = excluded.before_en,
  variables = excluded.variables, sort_order = excluded.sort_order;

insert into public.prompts (slug, category_id, title_ar, title_en, description_ar, description_en, body_ar, body_en, why_ar, why_en, before_ar, before_en, variables, sort_order)
select $s$reply-to-customer-complaint$s$, c.id, $s$رد على شكوى زبون$s$,
  $s$Reply to a customer complaint$s$,
  $s$رد بيهدّي الزبون، وبيعترف بالمشكلة، وبيقدم حل حقيقي، بدون ما يوعد بشي ما بتقدر تعمله.$s$,
  $s$A reply that calms the customer, acknowledges the problem, and offers a real fix without promising what you can't do.$s$,
  $s$ساعدني رد على زبون زعلان.
المصلحة: {{business}}
الشكوى:
"""
{{complaint}}
"""
يلي بقدر قدمه فعلاً: {{options}}
وين الرد: {{channel}}

القواعد:
- ابدأ بالاعتراف بإزعاجه، بدون ما تعترف بخطأ قبل الفحص وبدون دفاع.
- قدّم الحل من «يلي بقدر قدمه» بس، وما توعد بشي تاني.
- إذا الرد علني: خليه قصير، واطلب نكمل على الخاص.
- نبرة محترمة وهادية، ما فيها عبارات جاهزة متل «نعتذر عن أي إزعاج قد يكون حصل».
- أعطيني كمان رسالة الخاص يلي بتجي بعد الرد العلني.$s$,
  $s$Help me reply to an upset customer.
Business: {{business}}
Complaint:
"""
{{complaint}}
"""
What I can actually offer: {{options}}
Where the reply goes: {{channel}}

Rules:
- Start by acknowledging their frustration, without admitting fault before inspection and without being defensive.
- Offer only what's in "what I can actually offer"; promise nothing else.
- If it's public: keep it short and ask to continue in private messages.
- Respectful and calm, no canned lines like "we apologize for any inconvenience".
- Also give me the private message that follows the public reply.$s$,
  $s$الرد على الشكاوى العلنية بيقراه زباين تانيين كمان. الرد الهادي بيكسبك ثقتهن حتى لو الزبون ما رضي.
تحديد يلي بتقدر تقدمه بيمنع الـ AI يوعد بتعويضات ما بتقدر عليها.
الفرق بين الرد العلني والخاص مهم: بالعلن بتبين إنك مهتم، وبالخاص بتحل التفاصيل.
منع العبارات الجاهزة بيخلي الرد يبين إنه من شخص حقيقي، مو رد آلي.$s$,
  $s$Public complaint replies are read by other customers too; a calm reply earns their trust even if this customer stays unhappy.
Specifying what you can offer stops the AI promising compensation you can't afford.
Public vs private matters: in public you show you care; in private you sort out the details.
Banning canned phrases makes the reply sound like a real person, not a bot.$s$,
  $s$رد على هالزبون$s$,
  $s$Reply to this customer$s$,
  $s$[{"key":"business","label_ar":"نوع المصلحة","label_en":"Business type","example_ar":"محل صيانة موبايلات","example_en":"Phone repair shop","multiline":false},{"key":"complaint","label_ar":"الشكوى","label_en":"Complaint","example_ar":"صلحت شاشتي عندكن من أسبوع وهلق اللمس عم يعلق بالزاوية. مصاري عالفاضي!","example_en":"You fixed my screen a week ago and now touch is stuck in the corner. Waste of money!","multiline":true},{"key":"options","label_ar":"شو بتقدر تقدم فعلاً","label_en":"What you can actually offer","example_ar":"فحص مجاني، وإذا العطل من التركيب منبدلها ببلاش","example_en":"Free inspection; if it's an installation fault we replace it free","multiline":true},{"key":"channel","label_ar":"وين الرد","label_en":"Where the reply goes","example_ar":"تعليق علني على فيسبوك","example_en":"Public Facebook comment","multiline":false}]$s$::jsonb, 14
from public.categories c where c.slug = $s$business$s$
on conflict (slug) do update set category_id = excluded.category_id,
  title_ar = excluded.title_ar, title_en = excluded.title_en, description_ar = excluded.description_ar, description_en = excluded.description_en, body_ar = excluded.body_ar, body_en = excluded.body_en, why_ar = excluded.why_ar, why_en = excluded.why_en, before_ar = excluded.before_ar, before_en = excluded.before_en,
  variables = excluded.variables, sort_order = excluded.sort_order;

insert into public.prompts (slug, category_id, title_ar, title_en, description_ar, description_en, body_ar, body_en, why_ar, why_en, before_ar, before_en, variables, sort_order)
select $s$weekly-social-media-plan$s$, c.id, $s$خطة منشورات لأسبوع$s$,
  $s$A one-week social media plan$s$,
  $s$خطة منشورات متنوعة بتناسب مصلحتك الصغيرة، فيها أفكار بتقدر تصورها بموبايلك.$s$,
  $s$A varied posting plan for your small business, with ideas you can shoot on your phone.$s$,
  $s$اعملي خطة منشورات لأسبوع لمصلحتي.
المصلحة: {{business}}
الزباين: {{audience}}
الهدف: {{goal}}
عدد المنشورات: {{posts}}

لكل منشور:
- اليوم والوقت المقترح (وقلّي ليش هالوقت).
- نوعه: ورا الكواليس، أو منتج، أو رأي زبون حقيقي، أو عرض، أو معلومة مفيدة. نوّع ولا تكرر.
- فكرة الصورة أو الفيديو، بشي بقدر صوره بموبايلي بالمحل.
- النص المقترح (قصير).
- دعوة لفعل شي واضح (اطلب، أو احجز، أو علّق).

ما يكون أكتر من منشور واحد كله بيع مباشر. الباقي لازم يعطي قيمة أو يقرّب الناس من المحل.$s$,
  $s$Make a one-week posting plan for my business.
Business: {{business}}
Customers: {{audience}}
Goal: {{goal}}
Number of posts: {{posts}}

For each post:
- Suggested day and time (and why that time).
- Type: behind the scenes, product, real customer feedback, offer, or useful tip. Vary them, no repeats.
- A photo/video idea I can shoot on my phone in the shop.
- Suggested caption (short).
- A clear call to action (order, book, comment).

No more than one post should be a direct sales pitch; the rest should give value or bring people closer to the shop.$s$,
  $s$«بقدر صوره بموبايلي» بتخلي الخطة قابلة للتنفيذ لمصلحة ما عندها مصور ولا ميزانية.
تنويع الأنواع بيمنع الصفحة تصير إعلانات ورا بعض، فالناس بتبطّل تشوف.
ربط كل منشور بهدف ودعوة لفعل شي بيحول المتابعة لطلبات.
سؤال «ليش هالوقت» بيعلمك تفكر بجمهورك بدل ما تنشر عشوائي.$s$,
  $s$"Shoot on my phone" makes the plan doable for a business with no photographer or budget.
Varying post types stops the page becoming back-to-back ads that people tune out.
Tying each post to a goal and a call to action turns followers into orders.
Asking "why this time" teaches you to think about your audience instead of posting at random.$s$,
  $s$اعطيني أفكار بوستات لمحل حلويات$s$,
  $s$Give me post ideas for a sweets shop$s$,
  $s$[{"key":"business","label_ar":"المصلحة","label_en":"Business","example_ar":"محل حلويات عربية بحي سكني","example_en":"Arabic sweets shop in a residential area","multiline":false},{"key":"audience","label_ar":"الزباين","label_en":"Customers","example_ar":"عائلات الحي، وناس بيطلبوا لمناسبات","example_en":"Local families and people ordering for occasions","multiline":false},{"key":"goal","label_ar":"الهدف هالأسبوع","label_en":"This week's goal","example_ar":"زيادة طلبات الضيافة للمناسبات","example_en":"More orders for occasion trays","multiline":false},{"key":"posts","label_ar":"كم منشور","label_en":"How many posts","example_ar":"4","example_en":"4","multiline":false}]$s$::jsonb, 15
from public.categories c where c.slug = $s$business$s$
on conflict (slug) do update set category_id = excluded.category_id,
  title_ar = excluded.title_ar, title_en = excluded.title_en, description_ar = excluded.description_ar, description_en = excluded.description_en, body_ar = excluded.body_ar, body_en = excluded.body_en, why_ar = excluded.why_ar, why_en = excluded.why_en, before_ar = excluded.before_ar, before_en = excluded.before_en,
  variables = excluded.variables, sort_order = excluded.sort_order;

