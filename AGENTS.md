# لینگو فمیلی — یادداشت پروژه

- Next.js 16 + React 19 + Tailwind + TypeScript؛ دیتابیس PostgreSQL با Drizzle (در حالت seed بدون DB هم کار می‌کند).
- اجرا: `npm run dev` / `npm run build` / `npx tsc --noEmit`. وابستگی‌ها: `npm install`.
- صفحه‌های کلیدی: `/core-words` (۵۰۰ واژهٔ طلایی)، `/speaking` (تشخیص گفتار)، `/listening-comprehension` (درک مطلب شنیداری)، `/mock-exam` (آزمون CEFR A1–C2)، `/gap-fill` (تمرین جای خالی)، `/study-planner` (برنامهٔ هفتگی شخصی)، `/transform` (آزمایشگاه تبدیل جمله)، `/error-log` (دفتر اشتباهات شخصی)، `/writing-check` (تصحیح‌گر نوشته)، `/beginner` (راهنمای صفر تا صد)، `/journey` (مسیر کامل A1 تا C2 + چالش ۳۰ روزه)، `/roadmap`، `/tips`، `/tutor` (معلم هوشمند)، `/pronunciation` (تلفظ کامل)، `/phonics` (فونیکس)، `/tenses` (۱۲ زمان)، `/phrasal-verbs`، `/confusing-words`، `/irregular`، `/mistakes`، `/collocations`، `/prepositions`، `/linking-words`، `/verb-patterns`، `/sentence-builders`، `/word-formation`، `/spelling`، `/minimal-pairs`، `/writing-templates`، `/reading`.
- معلم هوشمند (`src/lib/tutor.ts`) با regex intent پاسخ می‌دهد؛ intent‌های جدید باید **قبل** از `lookupWord(q)` نهایی بیایند وگرنه سایه می‌شوند.
- `tutor-plus.ts` (در ابتدای `smartAnswer` صدا زده می‌شود): «چطور بگم…؟» با جست‌وجوی توکنی در `TRANSLATE_SENTENCES`/`SITUATIONS`/`ESSENTIAL_PHRASES`/`IDIOMS`، کالبدشکافی جمله (معنی کلمه‌به‌کلمه، زمان حدسی، نوع جمله) و «من کجای مسیرم؟» (بر اساس `opts.done`/`opts.cefr` و `recommendLesson`)؛ هم‌چنین «از صفر شروع کن» (نقشهٔ ۴ ایستگاهه با خواندن `lf_core_known`)، «آزمون آزمایشی» و «تمرین صحبت». پاسخ‌های «چطور بگم…؟» و «تحلیل جمله» اکنون `ctx` از نوع `topic` هم برمی‌گردانند تا پیگیری‌های «مثال بده» / «جمله بساز» کار کنند.
- `tutor-mastery.ts` (در ابتدای `tutorPlus` صدا زده می‌شود): «گزارش پیشرفتم» (خواندن `lf_core_known`، `lf_done`، `lf_profile`، `lf_leitner`، `lf_daily_done`، `lf_learner_profile`)، «چرا اشتباه کردم؟» (علت + `lintWriting` + برگهٔ گرامر)، «برنامه هفتگی بساز» (با `buildWeeklyPlan`)، «حرفه‌ای‌تر/طبیعی‌تر کن» و «واژهٔ پیشرفته یادم بده» (باند ۴)؛ گزارش پیشرفت، تعداد اشتباه‌های آمادهٔ مرور در `lf_error_log` را هم نشان می‌دهد.
- `tutor-round5.ts` (در ابتدای `tutorPlus` صدا زده می‌شود): «دفتر اشتباهاتم را مرور کن» (خواندن `lf_error_log` + تصحیح تعاملی با `ctx.kind === "error-review"`)، «تمرین تبدیل جمله» (`TRANSFORM_ITEMS` + `ctx.kind === "transform"` برای «سرنخ بده» / «پاسخ را ببین» / تصحیح پاسخ)، «چالش واژهٔ امروز» (واژهٔ بلدنشده از `lf_core_known` + `ctx.kind === "word-drill"`). پیگیری این سه حالت در ابتدای `smartAnswer` انجام می‌شود.
- لایهٔ هوشمند تازه (`src/lib/tutor-smart.ts` → `smartAnswer`) در `src/app/tutor/page.tsx` **قبل از** `answerQuery` صدا زده می‌شود: نکتهٔ یکتا، مسیر CEFR، چالش ۳۰ روزه، برگه‌های گرامری تکمیلی (`src/lib/grammar-plus.ts`)، آیلتس/تافل، انگلیسی کاری، لهجه، تعیین سطح، پیشنهاد کتاب، ترجمهٔ کلمه‌به‌کلمهٔ جمله، معنی فعل‌های عبارتی، فرق کلمات گیج‌کننده، ۱۲ زمان، افعال بی‌قاعده، اشتباه‌های رایج، ساختار جمله، ساخت واژه، پلن شخصی، حافظهٔ موضوعی (`TutorCtx.kind === "topic"` برای «مثال بده» / «ساده‌تر بگو» / «سطحش چیه؟» / «جمله بساز» / «کاربردش چیه؟» / «آزمونش بگیر» / «دوباره بگو»)، مرور غلط‌های آزمون و پیشنهاد مرور هدفمند، نقش‌بازی مکالمه و کارنامهٔ شخصی. اگر جوابی ندهد `null` برمی‌گرداند تا `answerQuery` جواب بدهد.
- تصحیح نوشته: `src/lib/writing-lint.ts` (۱۰۸ قاعده، خروجی `LintResult` با `issues/corrected/score/stats` و `LINT_RULES`) در صفحهٔ `/writing-check` و در `tutor-plus.ts` (قصد «تصحیح کن») استفاده می‌شود؛ قواعد محافظه‌کارانه‌اند و فقط وقتی چیزی واقعاً عوض شود مورد ثبت می‌شود.
- داده‌های تازه: `tenses12.ts`، `phrasal-verbs.ts`، `confusing-words.ts`، `irregular-verbs.ts`، `mistakes.ts`، `collocations.ts`، `prepositions.ts`، `linking-words.ts`، `verb-patterns.ts`، `sentence-builders.ts`، `word-formation.ts`، `spelling.ts`، `minimal-pairs.ts`، `writing-templates.ts`، `reading-passages.ts` + فایل‌های `*-more.ts` (گرامر، متن، موقعیت، بستهٔ واژه)؛ آزمون‌سازها در `quiz-more.ts` (در `tutor/page.tsx` قبل از تشخیص عمومی «آزمون» صدا زده می‌شوند). آمار همهٔ بخش‌ها در `stats.ts` (`STATS` و `faNum`) است — به‌جای عدد ثابت از آن استفاده کنید.
- نکته‌ها: `src/lib/study-tips.ts` (دادهٔ اصلی) + `tips-reading-writing.ts` + `tips-culture-exam-work.ts` + `tips-kids-goals-core.ts` + `tips-more.ts` + `tips-practice.ts` + `tips-tools-fluency.ts` + `tips-diagnostics.ts` + `tips-zero-to-hero.ts` + `tips-levels.ts`؛ `src/lib/study-tips-all.ts` همه را ادغام و بر اساس تیتر/توضیح یکسان‌سازی‌شده حذف‌تکرار می‌کند (به‌علاوهٔ `DROP_TITLES` برای نزدیک‌به‌تکراری‌ها) → ۱٬۲۹۱ نکتهٔ یکتا در ۴۳ دسته (`tips-extra.ts`، `tips-mastery.ts` و `tips-digital-life.ts` هم اضافه شدند). صفحه‌ها باید از `ALL_TIPS` / `ALL_TIP_CATS` استفاده کنند؛ دستهٔ جدید را در `EXTRA_TIP_CATS` هم اضافه کنید و بعد با اسکریپت Jaccard نزدیک‌به‌تکراری‌ها را چک کنید.
- جمله‌های کاربردی: `essential-phrases.ts` (۱۰۲ جمله، ۷ دسته) + `essential-phrases-more.ts` (۶۰ جمله، ۴ دستهٔ سفر/سلامت/کار/احساس)؛ صفحهٔ `/phrases` هر دو را ادغام می‌کند.
- `docs/` خروجی build استاتیک (GitHub Pages)؛ تغییرات کد را با `bash scripts/export-pages.sh` به‌روزرسانی می‌کند. ورک‌فلو `.github/workflows/pages-export.yml` هم بعد از هر push روی `main` (تغییر `src/`، `public/`، `next.config.ts`، `package*.json` یا اسکریپت export) خودکار `docs/` را بازسازی و با پیام `[skip-docs]` کامیت می‌کند.
- در export، API routes موقتاً park می‌شوند و `next.config.ts` type-check/ESLint را غیرفعال می‌کند (فقط در حالت export).
- تمرین‌های تازه: `/core-words` (`src/lib/core-words.ts` + `core-words-more.ts` + `core-words-fluency.ts`، ۵ باند ۱۰۰ واژه‌ای، پیشرفت در `lf_core_known`)، `/speaking` (میکروفون + `diffWords` در `src/lib/dictation.ts`)، `/listening-comprehension` (از `READING_PASSAGES` با پنهان‌سازی متن)، `/mock-exam` + `src/lib/mock-exams.ts` (بانک سؤال از کتاب‌ها، متن‌ها و برگه‌های گرامر، ۶ سطح A1–C2)؛ `/daily` (مأموریت روزانه)، `/dictation` (دیکته)، `/translate` (ترجمهٔ فارسی ← انگلیسی)، `/worksheets` (کاربرگ چاپی)، `/gap-fill` (`src/lib/gap-fill.ts`)، `/study-planner` (`src/lib/study-planner.ts`)، `/transform` (`src/lib/transform.ts`) و `/error-log` (`src/lib/error-log.ts`، کلید `lf_error_log`؛ دکمهٔ ذخیره در `/writing-check` هم به آن می‌نویسد). داده‌های مشترکشان در `src/lib/practice-data.ts` ساخته می‌شود (از کتاب‌ها، واژه‌نامه، موقعیت‌ها و عبارت‌ها)؛ منطق مقایسه در `src/lib/dictation.ts`، تصحیح ترجمه در `src/lib/translate.ts` و سازندهٔ کاربرگ در `src/lib/worksheets.ts` است. استایل چاپ کاربرگ در انتهای `globals.css` (`.ws-*` و `@page`) قرار دارد. مأموریت روزانه با `lf_daily_tasks` (تاریخ + کارهای انجام‌شده) و جایزه‌اش با `lf_daily_bonus` ذخیره می‌شود و چالش ۵ سوالی‌اش همان `lf_daily_done`/`lf_daily_score` صفحهٔ بازی‌ها را به کار می‌برد.
- معلم هوشمند intent‌های جدید دارد: خواندن، حافظه، گرامر پیشرفته (حال کامل، شرطی، مجهول)، راهنمای اپ، کودکان، والدین، یادگیری سریع، روزمره پیشرفته، سوال پرسیدن، اشتباه‌های ایرانی، خواب و یادگیری، اعداد/رنگ/روزها/ماه‌ها/ساعت.
- حداقل جفت‌ها (`src/lib/minimal-pairs.ts`): ۳۴ جفت صدا / ۱۰۲ جفت‌واژه برای فارسی‌زبانان (هم‌خوان‌ها + مصوت‌ها + خوشه‌های sks/sts، str/tr، kn). هر رکورد: `a`/`b` (IPA)، `title`/`fa`، `mouth` (جای زبان)، `l1Tip` (دام فارسی)، `pairs` (واژه‌های جفت)، `sentence`/`sentenceFa`. **قانون: هر دو صدای یک جفت نباید در دو رکورد تکرار شود** — قبل از افزودن رکورد جدید، `id` و زوج‌های IPA و زوج‌های واژه را با اسکریپت بررسی کنید.
- تمرین شنیداری: `src/components/ear-drill.tsx` (در صفحهٔ `/minimal-pairs` با شناسهٔ `#ear-drill`). یک واژه پخش می‌شود و کاربر از ۴ گزینه (شامل واژهٔ هم‌صدا) انتخاب می‌کند؛ امتیاز، زنجیره و بهترین زنجیره را نگه می‌دارد. **واژهٔ هم‌صدا هرگز نباید به‌عنوان گزینهٔ نادرستِ «کدام واژه به معنی X است» در `minimalPairQuiz` بیاید** — چون معنی‌اش متفاوت است و سؤال را بی‌جواب می‌کند.
- `findMinimalPair` (در `src/lib/minimal-pairs.ts`) قصدهای «تلفظ kn»، «فرق str و tr» و مانند آن را با نگاشت `alias` و تطبیق «یکی از دو صدا» پاسخ می‌دهد؛ هنگام افزودن جفت جدید، `alias` را هم به‌روز کنید.

## Pushing to GitHub
`git push origin main` uses a repo-local credential helper (stored in `.git/config`, never committed) that reads the PAT from `~/.config/lingo-family/github-token` (mode 600, outside the repo). Never copy the token into the repo, docs, or logs. If a push returns `403 Resource not accessible by integration`, the PAT lost `repo` scope — request a fresh one and overwrite that file.
- محتوای دور ۱۰ (این نشست): `idioms-extra.ts` (+۶۴ اصطلاح → ۱۵۰)، `phrasal-verbs-more.ts` (+۳۲ → ۱۶۰)، `situations-extra3.ts` (+۱۴ موقعیت → ۶۰ موقعیت / ۴۸۰ جمله)، `roleplay-more3.ts` (+۱۰ → ۴۰ نقش‌آفرینی، در `/tutor` با `pickRoleplay`)، `reading-passages-extra.ts` (+۸ متن / ۲۴ سؤال → ۵۶ متن / ۱۶۸ سؤال). قبل از هر افزودن محتوا `npx tsx scripts/validate-content.ts` را اجرا کنید (تکرار id/عنوان/جمله را fail می‌کند).

## Content completion map (2026-12)
- هر بخش محتوایی یک فایل «مکمل» دارد و در فایل والد merge می‌شود؛ فایل والد را بازآرایی نکن، فقط spread اضافه کن.
- شمارش‌های فعلی: idioms 150، phrasal 160، situations 88 (704 خط)، roleplays 64، readings 72 (216 سؤال)، writing 100، prepositions 140، collocations 200 (20 گروه فعلی)، confusing 100، minimal pairs 52 (هر ترکیب IPA یکتا)، linking words 120، core words 612 (باند ۱–۶)، tips 1351، packs 35 / 339 واژه.
- `scripts/validate-content.ts` را بعد از هر افزودن اجرا کن: id/عنوان/جمله/ترکیب IPA/واژهٔ تکراری را fail می‌کند و آمار می‌دهد.
- `pickRoleplay` امتیازی کار می‌کند (عنوان کامل > عنوان جزئی > واژهٔ عنوان) و ZWNJ را نرمال می‌کند؛ برای عنوان تازه هیچ تغییر دیگری لازم نیست.
- معلم هوشمند: `src/lib/tutor-coach.ts` (برنامهٔ ۷ روزه، آزمون ۵ سؤالی روزانه، کلید آزمون) در ابتدای `smartAnswer` صدا زده می‌شود؛ الگوها را با ZWNJ نرمال می‌کند. تست دود: `npx tsx scripts/tutor-coach-smoke.ts`.
- بعد از افزودن محتوا: `npx tsc --noEmit` → `npm run lint` → `./scripts/export-pages.sh` → commit شامل `docs/`.

## Build helpers (keep numbers honest)

- `src/lib/stats.ts` aggregates every dataset into `STATS` (one source of truth).
- `npm run counts` regenerates `src/lib/counts.ts` (numbers only) for the shared layout, so
  the nav/header do not pull every dataset into the client bundle. It runs automatically in
  `prebuild` and inside `scripts/export-pages.sh`.
- After adding content, run `npx tsx scripts/validate-content.ts` (no duplicate ids/options)
  and the export script before pushing.

## Content modules added (round 6)

- `src/lib/small-talk.ts` — 120 daily-conversation Q&A pairs (12 categories × 10, A1–B2).
- `src/lib/functions.ts` — 48 language functions × 3 registers (formal / neutral / casual).
- `src/lib/stress-rules.ts` — 33 word-stress and intonation rules with marked examples.
- `src/lib/tutor-extra6.ts` — tutor intents for the three modules above, wired at the very top of
  `answerQuery` (explicit requests only, so existing intents are untouched).
- Pages: `/small-talk`, `/functions`, `/stress`; linked from the header "بیشتر" menu, the mobile
  drawer, the roadmap library grid, the global search and the sitemap.
- Counts flow through `STATS` → `npm run counts` → `counts.ts`.

## Content modules added (round 7)

- `src/lib/idioms-themes.ts` — +94 idioms in 10 themes (body, animals, weather, food, money,
  time, home, colours, study, feelings) merged into `IDIOMS` with runtime de-duplication.
- `src/lib/collocations-more2.ts` — +80 collocations in 8 new verb groups (bring, set, meet,
  wear, write, play, work, show).
- `src/lib/mistakes-more2.ts` — +63 Persian-speaker mistakes (articles, prepositions, tense,
  state verbs, verb patterns).
- `src/lib/confusing-more2.ts` — +27 confusing word pairs (say/tell, make/do, few/little …).
- `src/lib/phrasal-more2.ts` — +59 phrasal verbs (turn on, put on, look for, give up …).
- `src/lib/methods.ts` — 28 evidence-based learning techniques with why / steps / time / pitfall.
- `src/app/methods/page.tsx` — `/methods` page with level filter, search and "pick one for today".
- `src/lib/tutor-search.ts` — universal fallback: when no intent matches, the tutor searches all
  datasets (idioms, phrasal verbs, collocations, linking words, mistakes, methods, small talk,
  functions, confusing pairs) instead of answering "نمی‌دانم".
- `src/lib/tutor-extra6.ts` — also handles method questions, multi-word phrase lookups
  ("معنی spill the beans", "meet a deadline") and stress/register/small-talk requests.
- All merged datasets de-duplicate at runtime, so no item can appear twice.

## Content modules added (round 8)

- `src/lib/course.ts` — 120-step "zero to C1" course: 12 CEFR stages × 10 steps, each with a
  measurable goal, a "read" link, a "practice" link, a success test and a time budget
  (~54 hours total). Merged nowhere else; the page tracks progress in localStorage.
- `src/app/course/page.tsx` — `/course`: progress bar, next-step CTA, stage accordions,
  all/todo/done filter, per-step checkboxes stored under `lf-course-progress-v1`.
- `src/lib/prepositions-more2.ts` — +43 new verb/adjective/noun + preposition pairs and
  time/place phrases (merged into `PREPOSITIONS` with de-duplication → 183 items).
- `src/lib/minimal-pairs-more2.ts` — +17 vowel and consonant contrasts (sheep/ship, bed/bad,
  bird/bored, s/she, n/ng, l/r …) merged into `MINIMAL_PAIRS` → 69 pairs.
- `src/lib/tutor-check.ts` — sentence checker (`checkSentence`) with ~30 Persian-speaker rules
  plus a scan over `MISTAKES`, and `courseNext()` for "قدم بعدی" style questions.
- `src/lib/tutor-extra6.ts` — wires sentence checking (Persian triggers or subject-first
  English sentences) and course guidance before the generic word lookup.
- Wiring: header "بیشتر" menu, mobile drawer, roadmap tile, global search section, sitemap,
  `STATS`/`COUNTS` (`courseSteps`, `courseStages`).

## Content modules added (round 11)

- `src/lib/essential-phrases-more2.ts` — +۶۰ جمله در ۶ دستهٔ جدید (فناوری/بانک/محله/دانشگاه/رفت‌وآمد/تماس و قرار)؛ در `/phrases`، `stats.ts`، `tutor-smart.ts`، `tutor-plus.ts`، `practice-data.ts` و `/daily` merge شد → ۲۲۱ جمله.
- `src/lib/small-talk-more.ts` — +۴۰ پرسش‌وپاسخ در ۴ دستهٔ جدید (تلفن/خرید/سلامتی/فناوری)؛ union `SmallTalkCat`، `SMALL_TALK_CATS`، آیکن‌ها و `smallTalkByTopic` گسترش یافتند → ۱۶۰ مکالمه / ۱۶ دسته.
- `src/lib/functions-more.ts` — +۲۴ کارکرد زبانی در دسته‌های موجود → ۷۲ کارکرد.
- `src/lib/homophones-more.ts` — +۲۴ گروه هم‌آوا (با `HOMOPHONES.push`) → ۸۰ گروه؛ هیچ واژه‌ای با ۵۶ گروه قبلی مشترک نیست.
- `src/lib/us-vs-uk-more2.ts` — +۴۰ تفاوت؛ ۶ مورد تکراریِ قدیمی از `us-vs-uk-more.ts` حذف شدند (trunk/hood/vacation/sidewalk/program/schedule) → ۱۴۶ مورد یکتا.
- `src/lib/reading-passages-extra3.ts` — +۸ متن / ۲۴ سؤال (A1×2، A2×2، B1×2، B2، C1) → ۸۰ متن / ۲۴۰ سؤال.
- `src/lib/tips-round11.ts` — +۶۰ نکته در ۳ دستهٔ جدید (`🧪 علم یادگیری`، `🧘 اضطراب و اعتمادبه‌نفس`، `🤝 یادگیری اجتماعی`)؛ در `EXTRA_TIP_CATS` و `ALL_TIPS` ثبت شد → ۱۵۸۷ نکته؛ Jaccard > 0.45 با نکته‌های قبلی: صفر.
- `src/lib/word-packs-more4.ts` — +۶ بسته / ۷۲ واژه (هتل/فرودگاه/دانشگاه/شبکه‌های اجتماعی/شخصیت/مزه و بافت) → ۵۳ بسته.
- `src/lib/tutor-round11.ts` — سه تمرین تعاملی: «مرور لایتنر» (کارت‌های سررسید با کلیدهای واقعی `lf_leitner`، به‌روزرسانی جعبه با `leitnerReview`، ctx `leitner-review` با stage_ask/grade)، «مکالمه آزاد» (تصحیح هر جمله با `checkSentence` + سؤال بعدی از `SMALL_TALK`، ctx `free-talk`؛ سؤال فارسی → null تا بقیهٔ معلم جواب دهد)، «هجی بگیر» (واژه از `ALL_PACK_WORDS` با `speakEn`، مقایسه با `normEn`، دو تلاش + سرنخ، ctx `spelling-bee`). ورودی‌ها در ابتدای زنجیرهٔ `tutorPlus`؛ پیگیری‌ها در ابتدای `smartAnswer` **قبل از extra6** (وگرنه جملهٔ انگلیسی مکالمه آزاد را تصحیح‌گر عمومی می‌قاپد).
- `scripts/validate-content.ts` حالا small-talk/functions/homophones/us-uk/phrases را هم برای id/جمله/زوج تکراری چک می‌کند و آمارشان را می‌دهد. تکراری‌های قدیمی پیدا‌شده («Good job!» در جمله‌ها، «مخالفت نرم» در کارکردها) رفع شدند.

## Content modules added (round 12)

- `src/lib/grammar-cards-round12.ts` — +۱۱ برگهٔ گرامری برای شکاف‌های واقعی (ضمایر انعکاسی، ترتیب صفت‌ها، حروف اضافهٔ حرکت، قید حالت، ترتیب کلمات SVO، سؤال غیرمستقیم، would like، شمارش‌پذیر/ناشمارش، it takes/spend/cost، سؤال منفی، پاسخ کوتاه) → ۹۱ برگه. **قانون: pattern برگه‌ها باید خاص باشد** (مثلاً `/spend|cost/` ممنوع چون `findGrammarCard` در `smartAnswer` قبل از جست‌وجوی واژه اجرا می‌شود و «معنی spend» را می‌بلعد).
- `src/lib/confusing-more3.ts` — +۲۴ جفت گیج‌کننده (almost/most، although/despite، fit/suit، must/have to، used to/be used to، win/beat …) → ۱۳۱ جفت؛ merge با فیلتر تکراری موجود.
- `src/lib/situations-extra6.ts` — +۱۰ موقعیت / ۸۰ جمله (کافه، اولین روز کار، کنترل گذرنامه، پشتیبانی فنی، تسویهٔ هتل، عروسی، عیادت، استعفا، گذرنامهٔ گم‌شده، افتتاح حساب) → ۹۸ موقعیت / ۷۸۴ جمله.
- `src/lib/roleplay-more6.ts` — +۸ نقش‌آفرینی هماهنگ با موقعیت‌های بالا (rp-coffee-order، rp-first-day، rp-immigration، rp-tech-help، rp-hotel-checkout، rp-wedding-guest، rp-hospital-visit، rp-resignation) → ۷۲.
- `src/lib/writing-more4.ts` — +۲۰ موضوع نوشتن → ۱۲۰.
- `src/lib/tips-round12.ts` — +۶۰ نکته در ۳ دستهٔ جدید (`🧳 مهاجرت و زندگی روزمره در خارج`، `🌐 لهجه‌ها و انگلیسی جهانی`، `🕰️ مدیریت زمان و انرژی`) → ۱۶۴۷ نکته / ۶۵ دسته؛ Jaccard > 0.45: صفر.
- `src/lib/tutor-round12.ts` — دو تمرین تایپی: «تمرین جای خالی» (`buildGapQuestions` + مقایسه با `normEn`، سرنخ/جواب/امتیاز، ctx `gap-drill`) و «تمرین ترجمه» (`TRANSLATE_SENTENCES` + `checkTranslation`/`maskSentence`، دو تلاش، ctx `translate-drill`). **ورودی و پیگیری هر دو در ابتدای `smartAnswer`** (قبل از extra6 و intent عمومی `/معنی|ترجمه/`) چون «تمرین ترجمه» شامل واژهٔ ترجمه است و در غیر این صورت بلعیده می‌شود.
- `scripts/validate-content.ts` حالا id/عنوان برگه‌های گرامر را هم چک می‌کند (`grammarCards` در آمار).

## Family series completion (round 13)

- سری فمیلی کامل شد: `src/lib/family-data-level6.ts` کتاب **سطح ۶** (B1+، ۱۵ درس کامل: گرامر + داستان اصیل + ۳ عبارت + ۸ واژه + ۵ سؤال) را اضافه می‌کند؛ با `SEED_BOOKS.push(LEVEL6_BOOK)` در انتهای `family-data.ts` merge می‌شود. جلد: `public/images/book-6.svg` (SVG چون `ResponsiveImg` برای غیر jpg/png بدون srcSet رندر می‌کند). همهٔ داستان‌ها/جمله‌ها تألیفی و هم‌راستا با سرفصل سری‌اند (کپی متن کتاب نیست).
- `src/lib/family-extra-starter.ts` … `family-extra-6.ts` + `family-data-extra.ts`: برای هر ۱۰۵ درس **+۴ واژه و +۲ عبارت** (درس ماه‌های سطح ۲: +۶ واژه تا ۱۲ ماه کامل شود). merge در انتهای `family-data.ts` با حلقهٔ push روی `u.vocab`/`u.phrases` — فایل والد بازآرایی نشده. نوع `UnitExtra` از `family-extra-starter.ts` export می‌شود.
- آمار جدید: books 7، lessons 105، bookWords 1262، questions 525؛ هر درس ۱۲ واژه و ۵ عبارت.
- به‌روزرسانی‌های کوچک هماهنگ: ناوبری `layout.tsx` (+سطح ۶)، `quizForLevel` سخت → [4,5,6]، `LEVEL_BANDS` برچسب «۴ تا ۶»، `recommendLesson` برای B1+/B2 → سطح ۶، متن «۷ کتاب» در `/books` و `/tutor` و یک نکته.
- **قانون واژه‌های کتاب:** تکراری درون هر درس ممنوع (validate چک می‌کند)؛ تکرار بین درس‌ها/کتاب‌های مختلف مجاز است (طراحی سری). واژه‌های تازهٔ کتاب به `SEED_WORD_SET` می‌روند و ممکن است چند واژهٔ بسته‌ها را از `ALL_PACK_WORDS` فیلتر کنند (طبیعی).

## Round 14 — coloring, video lessons, animations, AI coverage

- `/coloring` (`src/lib/coloring-scenes.ts` + `src/app/coloring/page.tsx`): ۸ صحنهٔ SVG تعاملی (خانه/گربه/ماهی/پروانه/ماشین/گل/ربات/بستنی)، پالت ۱۸ رنگ + رنگ دلخواه + پاک‌کن، undo/reset، دانلود PNG (serialize SVG → canvas)، ذخیره در `lf_coloring_v1`، کانفتی هنگام تکمیل. ناحیه‌ها با `React.createElement`-style spread از `attrs` رندر می‌شوند (`SVGProps<SVGRectElement>` cast).
- `/video-lessons` (`src/lib/video-lessons.ts` + page): ۸ قسمت / ۹۵ صحنهٔ متحرک با TTS (`speak` از `client.ts`)، زیرنویس دوزبانه، کنترل سرعت/صدا/پخش، نوار صحنه‌ها، ذخیرهٔ تماشا در `lf_video_watched`. قسمت‌های الفبا/رنگ/اعداد/خانواده از دادهٔ `kids.ts` ساخته می‌شوند (بدون تکرار داده).
- `src/components/confetti.tsx` + انیمیشن‌های `globals.css` (`anim-float/pop/wiggle/shimmer`, `confetti-piece`, `@keyframes lf-*` + `prefers-reduced-motion`).
- AI coverage: `tutor-search.ts` بازنویسی کامل — حالا **همهٔ** مجموعه‌ها را می‌گردد (واژه‌های کتاب با لینک `/learn/{level*100+pos}`، بسته‌ها، جمله‌ها، موقعیت‌ها، نکته‌ها، زمان‌ها، افعال بی‌قاعده، برگه‌های گرامر + ۹ منبع قبلی)، **توکن فارسی** هم می‌فهمد (`faTokens`) و در نبود نتیجه **تطبیق فازی** (levenshtein ≤۲) «منظورت … بود؟» می‌دهد. `ai-tutor.ts`: `aiTutorAnswer(question, history, cefr)` با پرامپت ساختاریافته + ۶ پیام آخر تاریخچه (صفحهٔ tutor تاریخچه را پاس می‌دهد). `tutor-round14.ts`: متضاد (از `ANTONYM_PAIRS`/`findAntonymPair` که از tutor.ts export شدند)، مترادف (۲۸ جفت)، جمع‌بندی با قاعده + بی‌قاعده‌ها؛ ورودی در ابتدای `smartAnswer`. دو redirect تازه در `GUIDE_REDIRECTS` برای «رنگ‌آمیزی» و «ویدیو/کارتون/انیمیشن».
- Wiring: ناوبری (آرایه‌های quick/drawer + فوتر layout)، sitemap، جست‌وجوی سراسری، کتابخانهٔ roadmap، کارت‌های صفحهٔ اصلی، `STATS` (`coloringScenes`, `videoLessons`, `videoSteps`) → counts.
