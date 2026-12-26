# لینگو فمیلی — یادداشت پروژه

- Next.js 16 + React 19 + Tailwind + TypeScript؛ دیتابیس PostgreSQL با Drizzle (در حالت seed بدون DB هم کار می‌کند).
- اجرا: `npm run dev` / `npm run build` / `npx tsc --noEmit`. وابستگی‌ها: `npm install`.
- صفحه‌های کلیدی: `/beginner` (راهنمای صفر تا صد)، `/journey` (مسیر کامل A1 تا C2 + چالش ۳۰ روزه)، `/roadmap`، `/tips`، `/tutor` (معلم هوشمند)، `/pronunciation` (تلفظ کامل)، `/phonics` (فونیکس).
- معلم هوشمند (`src/lib/tutor.ts`) با regex intent پاسخ می‌دهد؛ intent‌های جدید باید **قبل** از `lookupWord(q)` نهایی بیایند وگرنه سایه می‌شوند.
- لایهٔ هوشمند تازه (`src/lib/tutor-smart.ts` → `smartAnswer`) در `src/app/tutor/page.tsx` **قبل از** `answerQuery` صدا زده می‌شود: نکتهٔ یکتا، مسیر CEFR، چالش ۳۰ روزه، برگه‌های گرامری تکمیلی (`src/lib/grammar-plus.ts`)، آیلتس/تافل، انگلیسی کاری، لهجه، تعیین سطح، پیشنهاد کتاب، ترجمهٔ کلمه‌به‌کلمهٔ جمله. اگر جوابی ندهد `null` برمی‌گرداند تا `answerQuery` جواب بدهد.
- نکته‌ها: `src/lib/study-tips.ts` (دادهٔ اصلی) + `tips-reading-writing.ts` + `tips-culture-exam-work.ts` + `tips-kids-goals-core.ts`؛ `src/lib/study-tips-all.ts` همه را ادغام و بر اساس تیتر/توضیح یکسان‌سازی‌شده حذف‌تکرار می‌کند (به‌علاوهٔ `DROP_TITLES` برای نزدیک‌به‌تکراری‌ها) → ۴۲۱ نکتهٔ یکتا در ۱۵ دسته. صفحه‌ها باید از `ALL_TIPS` / `ALL_TIP_CATS` استفاده کنند؛ دستهٔ جدید را در `EXTRA_TIP_CATS` هم اضافه کنید.
- جمله‌های کاربردی: `essential-phrases.ts` (۱۰۲ جمله، ۷ دسته) + `essential-phrases-more.ts` (۶۰ جمله، ۴ دستهٔ سفر/سلامت/کار/احساس)؛ صفحهٔ `/phrases` هر دو را ادغام می‌کند.
- `docs/` خروجی build استاتیک (GitHub Pages)؛ تغییرات کد را با `bash scripts/export-pages.sh` به‌روزرسانی می‌کند. ورک‌فلو `.github/workflows/pages-export.yml` هم بعد از هر push روی `main` (تغییر `src/`، `public/`، `next.config.ts`، `package*.json` یا اسکریپت export) خودکار `docs/` را بازسازی و با پیام `[skip-docs]` کامیت می‌کند.
- در export، API routes موقتاً park می‌شوند و `next.config.ts` type-check/ESLint را غیرفعال می‌کند (فقط در حالت export).
- معلم هوشمند intent‌های جدید دارد: خواندن، حافظه، گرامر پیشرفته (حال کامل، شرطی، مجهول)، راهنمای اپ، کودکان، والدین، یادگیری سریع، روزمره پیشرفته، سوال پرسیدن، اشتباه‌های ایرانی، خواب و یادگیری، اعداد/رنگ/روزها/ماه‌ها/ساعت.
