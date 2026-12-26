# لینگو فمیلی — یادداشت پروژه

- Next.js 16 + React 19 + Tailwind + TypeScript؛ دیتابیس PostgreSQL با Drizzle (در حالت seed بدون DB هم کار می‌کند).
- اجرا: `npm run dev` / `npm run build` / `npx tsc --noEmit`. وابستگی‌ها: `npm install`.
- صفحه‌های کلیدی: `/beginner` (راهنمای صفر تا صد)، `/roadmap`، `/tips`، `/tutor` (معلم هوشمند)، `/pronunciation` (تلفظ کامل)، `/phonics` (فونیکس).
- معلم هوشمند (`src/lib/tutor.ts`) با regex intent پاسخ می‌دهد؛ intent‌های جدید باید **قبل** از `lookupWord(q)` نهایی بیایند وگرنه سایه می‌شوند.
- نکته‌ها (`src/lib/study-tips.ts`) با `TIP_CATS` فیلتر می‌شوند؛ دسته جدید باید در `TIP_CATS` هم اضافه شود. (۳۲۹ نکته در ۸ دسته)
- `docs/` خروجی build استاتیک (GitHub Pages)؛ تغییرات کد را با `bash scripts/export-pages.sh` به‌روزرسانی می‌کند.
- در export، API routes موقتاً park می‌شوند و `next.config.ts` type-check/ESLint را غیرفعال می‌کند (فقط در حالت export).
- معلم هوشمند intent‌های جدید دارد: خواندن، حافظه، گرامر پیشرفته (حال کامل، شرطی، مجهول)، راهنمای اپ، کودکان، والدین، یادگیری سریع، روزمره پیشرفته، سوال پرسیدن، اشتباه‌های ایرانی، خواب و یادگیری، اعداد/رنگ/روزها/ماه‌ها/ساعت.
