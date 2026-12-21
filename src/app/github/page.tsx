"use client";
import { useState } from "react";

const STEPS = [
  {
    t: "۱️⃣ ساخت ریپو در گیت‌هاب",
    d: "وارد github.com شو → دکمه + بالا → New repository → یک اسم مثل lingo-family بذار → Public → بدون تیک README → Create repository",
  },
  {
    t: "۲️⃣ اتصال پروژه به ریپو (در ترمینال)",
    d: "به‌جای USER و REPO نام کاربری و اسم ریپوی خودت را بگذار:",
    code: "git remote add origin https://github.com/USER/REPO.git\ngit branch -M main\ngit push -u origin main",
  },
  {
    t: "۳️⃣ اگر پوش با پسورد خطا داد (توکن بساز)",
    d: "Settings گیت‌هاب → Developer settings → Personal access tokens → Tokens (classic) → Generate new token → تیک repo → Generate. بعد به‌جای پسورد همان توکن را بده. یا با SSH:",
    code: "git remote set-url origin git@github.com:USER/REPO.git\ngit push -u origin main",
  },
  {
    t: "۴️⃣ آپدیت‌های بعدی",
    d: "هر تغییری دادی فقط این سه خط:",
    code: 'git add -A\ngit commit -m "update"\ngit push',
  },
  {
    t: "۵️⃣ انتشار رایگان روی Vercel",
    d: "وارد vercel.com شو → Add New Project → ریپوی lingo-family را Import کن → متغیر DATABASE_URL را اضافه کن (از Neon یا Supabase رایگان بگیر) → Deploy. تمام! 🎉",
  },
];

export default function GithubHelp() {
  const [copied, setCopied] = useState<number | null>(null);
  const copy = async (text: string, i: number) => {
    try { await navigator.clipboard.writeText(text); setCopied(i); setTimeout(() => setCopied(null), 1500); } catch {}
  };
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-black text-center">🐙 انتشار در گیت‌هاب خودت</h1>
      <p className="text-center text-slate-500 text-sm mt-2">پروژه همین حالا داخل گیت محلی کامیت شده و آماده پوش است — فقط ۲ دقیقه!</p>
      <div className="mt-6 space-y-4">
        {STEPS.map((s, i) => (
          <div key={i} className="bg-white rounded-3xl p-6 border shadow">
            <div className="font-black">{s.t}</div>
            <p className="text-[13px] text-slate-600 leading-7 mt-1">{s.d}</p>
            {s.code && (
              <div className="mt-3 relative">
                <pre dir="ltr" style={{ textAlign: "left" }} className="bg-slate-900 text-emerald-300 rounded-2xl p-4 text-[13px] font-mono overflow-x-auto">{s.code}</pre>
                <button onClick={() => copy(s.code!, i)} className="absolute top-2 right-2 px-3 py-1.5 rounded-xl bg-white/10 text-white text-xs font-black">
                  {copied === i ? "✅ کپی شد!" : "📋 کپی"}
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-3xl bg-amber-50 border border-amber-200 p-5 text-[13px] leading-7">
        💡 <b>نکته امنیتی:</b> فایل <span className="font-en font-bold">.env</span> (رمز دیتابیس) به‌صورت خودکار در گیت‌هاب آپلود <b>نمی‌شود</b> — خیالت راحت! فقط فایل <span className="font-en font-bold">.env.example</span> می‌رود.
      </div>
    </div>
  );
}
