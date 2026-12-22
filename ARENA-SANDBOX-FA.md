# اتصال سندباکس Arena به ریپو — راهنمای کامیت و پوش

این محیط (`/app`) الان **دقیقاً همین ریپوی `lingo-family`** است:

- ریموت: `https://github.com/legolasoriginall/lingo-family.git`
- برنچ: `main` (متصل به `origin/main`)
- وضعیت: `working tree clean` بعد از سینک
- هویت گیت سندباکس: `Arena AI <arena-ai@local.dev>`

## الان چه کاری انجام شده؟

1. `git clone https://github.com/legolasoriginall/lingo-family.git` به `/tmp/lingo-family`
2. سینک کامل فایل‌ها به `/app` + حفظ `.git` و `.env`
3. `git config user.name/email` برای کامیت
4. نصب وابستگی `lucide-react` و اعتبارسنجی بیلد (`next typegen` + `tsc --noEmit` + `next build` — ۱۱۱ صفحه)

## برای پوش واقعی چه لازم است؟

ریپو متعلق به `legolasoriginall` است. پوش با HTTPS بدون احراز هویت ممکن نیست.
کافی است یک **Personal Access Token** با دسترسی `repo` بسازید و به من بدهید، یا در محیط به‌صورت متغیر `GITHUB_TOKEN` ست کنید.

ساخت توکن (۱ دقیقه):

1. گیت‌هاب → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token → تیک `repo` → Generate
3. توکن را کپی کنید (فقط یک‌بار نمایش داده می‌شود)

بعد یکی از این دو راه:

```bash
# راه ۱ — موقت (در حافظه، بدون ذخیره در فایل):
export GITHUB_TOKEN="ghp_xxx..."
./scripts/git-push-helper.sh

# راه ۲ — دستی:
git remote set-url origin "https://legolasoriginall:ghp_xxx...@github.com/legolasoriginall/lingo-family.git"
git push origin main
# بعد از پوش، برای امنیت ریموت را برگردانید:
git remote set-url origin "https://github.com/legolasoriginall/lingo-family.git"
```

> نکته امنیتی: توکن را هیچ‌وقت داخل کد یا کامیت قرار ندهید. `.gitignore` این ریپو فایل‌های `.token*` و `.askpass.sh` را نادیده می‌گیرد.

## دستورات پرکاربرد داخل سندباکس

```bash
git status --short --branch
git log --oneline -5
git remote -v
git add -A && git commit -m "پیام شما"
git push origin main
```

## اسکریپت کمکی

`scripts/git-push-helper.sh` به‌صورت خودکار از `GITHUB_TOKEN` یا `GH_TOKEN` استفاده می‌کند و بدون لو رفتن توکن در لاگ، پوش می‌کند.
