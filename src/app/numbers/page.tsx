"use client";
import { useState } from "react";
import Link from "next/link";
import { speak } from "@/lib/client";

function slowSay(t: string) {
  try {
    const s = window.speechSynthesis;
    if (!s) return;
    s.cancel();
    const u = new SpeechSynthesisUtterance(t);
    u.lang = "en-US";
    u.rate = 0.55;
    s.speak(u);
  } catch {}
}

type Item = { en: string; fa: string; emoji: string };
type Sec = { e: string; t: string; items: Item[] };

const SECTIONS: Sec[] = [
  {
    e: "🔢", t: "اعداد ۱ تا ۲۰",
    items: [
      { en: "one", fa: "یک", emoji: "1️⃣" }, { en: "two", fa: "دو", emoji: "2️⃣" },
      { en: "three", fa: "سه", emoji: "3️⃣" }, { en: "four", fa: "چهار", emoji: "4️⃣" },
      { en: "five", fa: "پنج", emoji: "5️⃣" }, { en: "six", fa: "شش", emoji: "6️⃣" },
      { en: "seven", fa: "هفت", emoji: "7️⃣" }, { en: "eight", fa: "هشت", emoji: "8️⃣" },
      { en: "nine", fa: "نه", emoji: "9️⃣" }, { en: "ten", fa: "ده", emoji: "🔟" },
      { en: "eleven", fa: "یازده", emoji: "1️⃣1️⃣" }, { en: "twelve", fa: "دوازده", emoji: "1️⃣2️⃣" },
      { en: "thirteen", fa: "سیزده", emoji: "1️⃣3️⃣" }, { en: "fourteen", fa: "چهارده", emoji: "1️⃣4️⃣" },
      { en: "fifteen", fa: "پانزده", emoji: "1️⃣5️⃣" }, { en: "sixteen", fa: "شانزده", emoji: "1️⃣6️⃣" },
      { en: "seventeen", fa: "هفده", emoji: "1️⃣7️⃣" }, { en: "eighteen", fa: "هجده", emoji: "1️⃣8️⃣" },
      { en: "nineteen", fa: "نوزده", emoji: "1️⃣9️⃣" }, { en: "twenty", fa: "بیست", emoji: "2️⃣0️⃣" },
    ],
  },
  {
    e: "💯", t: "ده‌تایی‌ها تا ۱۰۰",
    items: [
      { en: "thirty", fa: "سی", emoji: "3️⃣0️⃣" }, { en: "forty", fa: "چهل", emoji: "4️⃣0️⃣" },
      { en: "fifty", fa: "پنجاه", emoji: "5️⃣0️⃣" }, { en: "sixty", fa: "شصت", emoji: "6️⃣0️⃣" },
      { en: "seventy", fa: "هفتاد", emoji: "7️⃣0️⃣" }, { en: "eighty", fa: "هشتاد", emoji: "8️⃣0️⃣" },
      { en: "ninety", fa: "نود", emoji: "9️⃣0️⃣" }, { en: "one hundred", fa: "صد", emoji: "💯" },
    ],
  },
  {
    e: "🎨", t: "رنگ‌ها",
    items: [
      { en: "red", fa: "قرمز", emoji: "🔴" }, { en: "blue", fa: "آبی", emoji: "🔵" },
      { en: "green", fa: "سبز", emoji: "🟢" }, { en: "yellow", fa: "زرد", emoji: "🟡" },
      { en: "orange", fa: "نارنجی", emoji: "🟠" }, { en: "purple", fa: "بنفش", emoji: "🟣" },
      { en: "pink", fa: "صورتی", emoji: "🌸" }, { en: "brown", fa: "قهوه‌ای", emoji: "🟤" },
      { en: "black", fa: "مشکی", emoji: "⚫" }, { en: "white", fa: "سفید", emoji: "⚪" },
      { en: "gray", fa: "خاکستری", emoji: "🌫️" }, { en: "golden", fa: "طلایی", emoji: "🪙" },
    ],
  },
  {
    e: "📅", t: "روزهای هفته",
    items: [
      { en: "Saturday", fa: "شنبه", emoji: "📅" }, { en: "Sunday", fa: "یکشنبه", emoji: "📅" },
      { en: "Monday", fa: "دوشنبه", emoji: "📅" }, { en: "Tuesday", fa: "سه‌شنبه", emoji: "📅" },
      { en: "Wednesday", fa: "چهارشنبه", emoji: "📅" }, { en: "Thursday", fa: "پنجشنبه", emoji: "📅" },
      { en: "Friday", fa: "جمعه", emoji: "🎉" },
    ],
  },
  {
    e: "🗓️", t: "ماه‌ها",
    items: [
      { en: "January", fa: "ژانویه", emoji: "❄️" }, { en: "February", fa: "فوریه", emoji: "❄️" },
      { en: "March", fa: "مارس", emoji: "🌷" }, { en: "April", fa: "آوریل", emoji: "🌷" },
      { en: "May", fa: "مه", emoji: "🌷" }, { en: "June", fa: "ژوئن", emoji: "☀️" },
      { en: "July", fa: "ژوئیه", emoji: "☀️" }, { en: "August", fa: "اوت", emoji: "☀️" },
      { en: "September", fa: "سپتامبر", emoji: "🍂" }, { en: "October", fa: "اکتبر", emoji: "🍂" },
      { en: "November", fa: "نوامبر", emoji: "🍂" }, { en: "December", fa: "دسامبر", emoji: "❄️" },
    ],
  },
  {
    e: "🌤️", t: "فصل‌ها",
    items: [
      { en: "spring", fa: "بهار", emoji: "🌸" }, { en: "summer", fa: "تابستان", emoji: "☀️" },
      { en: "autumn", fa: "پاییز", emoji: "🍂" }, { en: "winter", fa: "زمستان", emoji: "❄️" },
    ],
  },
];

export default function NumbersPage() {
  const [q, setQ] = useState("");
  const secs = SECTIONS.map((s) => ({
    ...s,
    items: s.items.filter((i) => !q.trim() || i.en.toLowerCase().includes(q.trim().toLowerCase()) || i.fa.includes(q.trim())),
  })).filter((s) => s.items.length > 0);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🔢 اعداد، رنگ‌ها و زمان</h1>
      <p className="text-center text-slate-500 text-sm mt-1">اولین قدم صفرتاصد: بشمر، رنگ کن، روزها را بگو — همه با تلفظ 🔊🐢</p>
      <div className="mt-5 max-w-xl mx-auto">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="جست‌وجو... مثل red یا جمعه" className="w-full px-5 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow text-sm" />
      </div>
      {secs.map((s) => (
        <div key={s.t} className="mt-7">
          <h2 className="font-black text-xl">{s.e} {s.t} <span className="text-xs text-slate-400 font-bold">({s.items.length})</span></h2>
          <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-2">
            {s.items.map((i) => (
              <div key={i.en} className="bg-white rounded-2xl border p-3 text-center card-hover">
                <div className="text-2xl">{i.emoji}</div>
                <div className="font-en font-black text-indigo-700" dir="ltr">{i.en}</div>
                <div className="text-xs font-black">{i.fa}</div>
                <div className="mt-1 flex gap-1 justify-center">
                  <button onClick={() => speak(i.en)} title="تلفظ" className="text-[11px] font-black bg-blue-50 px-2.5 py-1 rounded-full">🔊</button>
                  <button onClick={() => slowSay(i.en)} title="آهسته" className="text-[11px] font-black bg-amber-50 px-2.5 py-1 rounded-full">🐢</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      {secs.length === 0 && <p className="text-center text-slate-400 font-bold mt-8">چیزی پیدا نشد 🔍</p>}
      <div className="mt-8 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/tutor" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">تمرین با معلم 🦉</Link>
        <Link href="/roadmap" className="px-6 py-3 rounded-2xl bg-white border font-black">🗺️ نقشه راه</Link>
      </div>
    </div>
  );
}
