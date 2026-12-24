"use client";
import { useMemo } from "react";
import Link from "next/link";
import { SEED_BOOKS } from "@/lib/family-data";
import { speak } from "@/lib/client";

type T = { e: string; t: string; en: string; formula: string; use: string; keys: string[]; mistake: string; ex: { en: string; fa: string }[] };

const TENSES: T[] = [
  {
    e: "☀️", t: "حال ساده", en: "Present Simple", formula: "I/You/We/They + فعل • He/She/It + فعل+s",
    use: "عادت‌های همیشگی و حقیقت‌ها: هر روز چه کار می‌کنی؟",
    keys: ["every day", "always", "usually"],
    mistake: "یادت نرود سوم شخص s می‌گیرد: He go ✖️ → He goes ✔️",
    ex: [
      { en: "I like apples.", fa: "من سیب دوست دارم." },
      { en: "She goes to school.", fa: "او به مدرسه می‌رود." },
      { en: "They play football.", fa: "آن‌ها فوتبال بازی می‌کنند." },
    ],
  },
  {
    e: "🕰️", t: "گذشته ساده", en: "Past Simple", formula: "فعل+ed (باقاعده) • was/were • شکل دوم افعال بی‌قاعده",
    use: "کارهای تمام‌شده دیروز و قبل: دیروز چه کردی؟",
    keys: ["yesterday", "last night", "ago"],
    mistake: "بعد از did شکل ساده می‌آید: Did you went? ✖️ → Did you go? ✔️",
    ex: [
      { en: "I played yesterday.", fa: "من دیروز بازی کردم." },
      { en: "She was happy.", fa: "او خوشحال بود." },
      { en: "We watched a film.", fa: "ما فیلم دیدیم." },
    ],
  },
  {
    e: "🚀", t: "آینده با will", en: "Future with will", formula: "will + فعل (برای همه یکسان!)",
    use: "تصمیم‌های لحظه‌ای و پیش‌بینی فردا: فردا چه می‌کنی؟",
    keys: ["tomorrow", "next week", "soon"],
    mistake: "بعد از will هیچ‌وقت s یا to نیاور: He will goes ✖️ → He will go ✔️",
    ex: [
      { en: "I will help you.", fa: "به تو کمک می‌کنم." },
      { en: "It will rain tomorrow.", fa: "فردا باران می‌بارد." },
      { en: "She will be a doctor.", fa: "او دکتر می‌شود." },
    ],
  },
  {
    e: "👀", t: "حال استمراری", en: "Present Continuous", formula: "am/is/are + فعل+ing",
    use: "کاری که همین الان در حال انجام است: الان داری چه کار می‌کنی؟",
    keys: ["now", "right now", "Look!", "Listen!"],
    mistake: "ing را جا نینداز: I am play ✖️ → I am playing ✔️",
    ex: [
      { en: "I am reading now.", fa: "من الان دارم می‌خوانم." },
      { en: "They are playing.", fa: "آن‌ها دارند بازی می‌کنند." },
      { en: "Look! It is raining.", fa: "نگاه کن! دارد باران می‌بارد." },
    ],
  },
];

function findLesson(keyword: string): { href: string; title: string } {
  for (const b of SEED_BOOKS) for (const u of b.units) {
    if (u.gFa.includes(keyword)) return { href: `/learn/${b.level * 100 + u.position}`, title: `درس «${u.titleFa}» 📖` };
  }
  return { href: "/grammar", title: "فهرست گرامر 🧠" };
}

export default function TensesPage() {
  const links = useMemo(() => [findLesson("حال ساده"), findLesson("گذشته ساده"), findLesson("آینده"), findLesson("استمراری")], []);
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🕰️ ۴ زمان اصلی انگلیسی</h1>
      <p className="text-center text-slate-500 text-sm mt-1">با همین ۴ زمان، ۸۰٪ حرف‌های روزمره را می‌زنی! فرمول + مثال + اشتباه رایج</p>
      <div className="mt-6 space-y-4">
        {TENSES.map((t, i) => (
          <div key={t.en} className="bg-white rounded-3xl p-6 border shadow card-hover">
            <div className="flex items-center gap-2"><span className="text-4xl">{t.e}</span><div><div className="font-black text-lg">{i + 1}. {t.t}</div><div className="font-en text-xs text-slate-400 font-bold" dir="ltr" style={{ textAlign: "left" }}>{t.en}</div></div></div>
            <div className="mt-3 rounded-2xl bg-indigo-50 p-3 text-sm font-black text-indigo-800">📐 فرمول: <span className="font-en" dir="ltr">{t.formula}</span></div>
            <div className="mt-2 text-[13px] text-slate-600 leading-7">🎯 کاربرد: {t.use}</div>
            <div className="mt-1 flex gap-1.5 flex-wrap">{t.keys.map((k) => (<span key={k} className="text-[11px] font-black bg-amber-50 text-amber-800 px-2.5 py-1 rounded-full font-en" dir="ltr">🔑 {k}</span>))}</div>
            <div className="mt-3 space-y-1.5">
              {t.ex.map((x) => (
                <div key={x.en} className="flex items-center gap-2 bg-slate-50 rounded-2xl p-2.5">
                  <div className="flex-1 min-w-0"><div className="font-en font-black text-indigo-700" dir="ltr" style={{ textAlign: "left" }}>{x.en}</div><div className="text-[13px] font-bold">{x.fa}</div></div>
                  <button onClick={() => speak(x.en)} className="w-9 h-9 rounded-xl bg-blue-50 shrink-0">🔊</button>
                </div>
              ))}
            </div>
            <div className="mt-2 text-[12px] bg-rose-50 border border-rose-200 rounded-xl p-2">🚫 {t.mistake}</div>
            <Link href={links[i].href} className="mt-3 inline-block text-[12px] font-black text-indigo-600">{links[i].title} ←</Link>
          </div>
        ))}
      </div>
      <div className="mt-8 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/grammar" className="px-6 py-3 rounded-2xl bg-white border font-black">🧠 فهرست کامل گرامر</Link>
        <Link href="/tutor" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">سوال از معلم 🦉</Link>
      </div>
    </div>
  );
}
