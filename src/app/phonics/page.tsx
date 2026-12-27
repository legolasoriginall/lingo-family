"use client";
import Link from "next/link";
import { SpeakButtons } from "@/components/speak";
const ALPHABET: [string, string, string][] = [
  ["A", "apple", "🍎"], ["B", "ball", "⚽"], ["C", "cat", "🐱"], ["D", "dog", "🐶"],
  ["E", "egg", "🥚"], ["F", "fish", "🐟"], ["G", "grapes", "🍇"], ["H", "hat", "👒"],
  ["I", "ice cream", "🍦"], ["J", "juice", "🧃"], ["K", "kite", "🪁"], ["L", "lion", "🦁"],
  ["M", "moon", "🌙"], ["N", "nose", "👃"], ["O", "orange", "🍊"], ["P", "pizza", "🍕"],
  ["Q", "queen", "👸"], ["R", "rainbow", "🌈"], ["S", "sun", "☀️"], ["T", "tiger", "🐯"],
  ["U", "umbrella", "☔"], ["V", "vegetable", "🥦"], ["W", "whale", "🐳"], ["X", "box", "📦"],
  ["Y", "yellow", "💛"], ["Z", "zebra", "🦓"],
];

const DIGRAPHS: { t: string; ex: [string, string][]; fa: string }[] = [
  { t: "sh", fa: "صدای «ش»", ex: [["fish", "🐟"], ["ship", "🚢"], ["brush", "🖌️"]] },
  { t: "ch", fa: "صدای «چ»", ex: [["cheese", "🧀"], ["chair", "💺"], ["chicken", "🐔"]] },
  { t: "th", fa: "صدای «ذ/ث» (زبان بین دندان)", ex: [["this", "👉"], ["that", "👈"], ["mouth", "👄"]] },
  { t: "ph", fa: "صدای «ف»", ex: [["phone", "☎️"], ["photo", "📷"], ["dolphin", "🐬"]] },
  { t: "wh", fa: "صدای «و»", ex: [["whale", "🐳"], ["white", "⚪"], ["wheel", "🎡"]] },
  { t: "ck", fa: "صدای «ک» آخر کلمه", ex: [["duck", "🦆"], ["black", "⬛"], ["clock", "🕐"]] },
  { t: "ee", fa: "صدای «ای» کشیده", ex: [["bee", "🐝"], ["tree", "🌳"], ["green", "🟢"]] },
  { t: "oo", fa: "صدای «او»", ex: [["book", "📖"], ["moon", "🌙"], ["school", "🏫"]] },
  { t: "ai / ay", fa: "صدای «ای»", ex: [["rain", "🌧️"], ["train", "🚂"], ["day", "☀️"]] },
  { t: "oa", fa: "صدای «اُو»", ex: [["boat", "⛵"], ["coat", "🧥"], ["soap", "🧼"]] },
  { t: "ar", fa: "صدای «آر»", ex: [["star", "⭐"], ["car", "🚗"], ["park", "🌳"]] },
  { t: "or", fa: "صدای «اُر»", ex: [["horse", "🐴"], ["short", "📐"], ["corn", "🌽"]] },
];

const SILENT: { t: string; fa: string; ex: [string, string][] }[] = [
  { t: "kn", fa: "«k» خوانده نمی‌شود", ex: [["know", "🧠"], ["knife", "🔪"], ["knock", "🚪"]] },
  { t: "wr", fa: "«w» خوانده نمی‌شود", ex: [["write", "✍️"], ["wrong", "❌"], ["wrist", "🤚"]] },
  { t: "mb", fa: "«b» خوانده نمی‌شود", ex: [["lamb", "🐑"], ["thumb", "👍"], ["climb", "🧗"]] },
  { t: "gh", fa: "«gh» خوانده نمی‌شود", ex: [["night", "🌙"], ["light", "💡"], ["high", "⬆️"]] },
  { t: "lk", fa: "«l» خوانده نمی‌شود", ex: [["walk", "🚶"], ["talk", "🗣️"], ["chalk", "🖍️"]] },
  { t: "gn", fa: "«g» خوانده نمی‌شود", ex: [["sign", "🪧"], ["foreign", "🌍"], ["design", "🎨"]] },
];

const CHANTS: { book: string; color: string; lines: string[]; fa: string }[] = [
  { book: "استارتر", color: "#f97316", fa: "سلام و رنگ‌ها", lines: ["Hello, hello, clap your hands!", "Red and yellow, touch your toes!", "One little monkey, two little cats!", "Colours are fun for girls and boys!"] },
  { book: "سطح ۱", color: "#2563eb", fa: "مدرسه و غذا", lines: ["Pen and pencil, book and bag!", "Apples, pizza in my lunchbox!", "Run and jump and swim and play!", "School is fun, hip hip hooray!"] },
  { book: "سطح ۲", color: "#16a34a", fa: "پارک و مشاغل", lines: ["Monday, Tuesday, ride my bike!", "Doctor, teacher, what you like?", "Sunny, rainy, snow or shine!", "Park and playground, feeling fine!"] },
  { book: "سطح ۳", color: "#9333ea", fa: "سفر و طبیعت", lines: ["Trains and planes, let's all go!", "Lions, tigers, row by row!", "Yesterday we swam and ran!", "Pack your bags, catch if you can!"] },
  { book: "سطح ۴", color: "#0d9488", fa: "فضا و آینده", lines: ["Rockets flying to the moon!", "Morning, evening, night and noon!", "Invent, discover, dream and do!", "The bright future waits for you!"] },
  { book: "سطح ۵", color: "#db2777", fa: "جهان و موفقیت", lines: ["Biggest, smallest, fast and slow!", "Save the planet, watch it grow!", "If you try, you will succeed!", "Read a book and plant a seed!"] },
];

export default function Phonics() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🔤 فونیکس کامل + آهنگ‌ها</h1>
      <p className="text-center text-slate-500 text-sm mt-1">صدای حروف را بشنو، تکرار کن و با آهنگ هر کتاب جشن بگیر 🎵 • روی هر کارت بزن تا تلفظ شود</p>

      <h2 className="mt-8 font-black text-xl">🔠 الفبای انگلیسی با مثال کتاب‌ها</h2>
      <div className="mt-3 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
        {ALPHABET.map(([l, w, e]) => (
          <div key={l} className="bg-white rounded-2xl p-3 border shadow card-hover text-center">
            <div className="font-en font-black text-3xl text-indigo-600">{l}<span className="text-lg text-slate-300">{l.toLowerCase()}</span></div>
            <div className="text-3xl mt-1">{e}</div>
            <div className="font-en font-bold text-sm" dir="ltr">{w}</div>
            <SpeakButtons text={`${l}. ${w}`} className="justify-center mt-1.5" />
          </div>
        ))}
      </div>

      <h2 className="mt-10 font-black text-xl">🧩 ترکیب‌های مهم (صداهای دوحرفی)</h2>
      <p className="text-xs text-slate-500 mt-1">راز روان‌خوانی همین‌هاست! هر ترکیب را گوش بده و مثال‌هایش را تکرار کن.</p>
      <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {DIGRAPHS.map((d) => (
          <div key={d.t} className="bg-white rounded-3xl p-5 border shadow">
            <div className="flex items-center justify-between">
              <span className="font-en font-black text-3xl text-fuchsia-600" dir="ltr">{d.t}</span>
              <SpeakButtons text={d.t} usLabel="🇺🇸 صدا" gbLabel="🇬🇧 صدا" />
            </div>
            <div className="text-[11px] font-bold text-slate-500 mt-1">{d.fa}</div>
            <div className="mt-2 flex gap-2">
              {d.ex.map(([w, e]) => (
                <div key={w} className="flex-1 bg-slate-50 border rounded-2xl py-2 text-center hover:border-indigo-300">
                                  <span className="text-2xl block">{e}</span>
                                  <span className="font-en font-bold text-sm" dir="ltr">{w}</span>
                                  <SpeakButtons text={w} className="justify-center mt-1" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-10 font-black text-xl">🤫 حروف ساکت (نوشته می‌شوند، خوانده نه!)</h2>
      <p className="text-xs text-slate-500 mt-1">حرف رنگی را نخوان! مثلاً know را «نو» بگو نه «کِنو».</p>
      <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {SILENT.map((d) => (
          <div key={d.t} className="bg-white rounded-3xl p-5 border shadow">
            <div className="flex items-center justify-between">
              <span className="font-en font-black text-3xl text-slate-400 line-through" dir="ltr">{d.t}</span>
              <SpeakButtons text={d.ex[0][0]} usLabel="🇺🇸 مثال" gbLabel="🇬🇧 مثال" />
            </div>
            <div className="text-[11px] font-bold text-slate-500 mt-1">{d.fa}</div>
            <div className="mt-2 flex gap-2">
              {d.ex.map(([w, e]) => (
                <div key={w} className="flex-1 bg-slate-50 border rounded-2xl py-2 text-center hover:border-indigo-300">
                                  <span className="text-2xl block">{e}</span>
                                  <span className="font-en font-bold text-sm" dir="ltr">{w}</span>
                                  <SpeakButtons text={w} className="justify-center mt-1" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Link href="/minimal-pairs" className="shine mt-10 block rounded-3xl btn-magic text-white p-6 shadow-xl">
        <div className="font-black text-xl">😜 تله‌های تلفظی — مرجع کامل جفت‌های گیج‌کننده!</div>
        <p className="mt-1 text-sm text-white/80 leading-7">ده‌ها جفت صدا با جای زبان، دام زبان مادری، جست‌وجو و دکمه شنیدن — بزن و وارد شو 👈</p>
      </Link>

      <h2 className="mt-10 font-black text-xl">🎵 آهنگ هر کتاب (بخوان و برقص!)</h2>
      <div className="mt-3 grid md:grid-cols-2 gap-4">
        {CHANTS.map((c) => (
          <div key={c.book} className="rounded-3xl p-6 text-white shadow" style={{ background: `linear-gradient(135deg, ${c.color}, #0f172a)` }}>
            <div className="font-black">🎵 آهنگ {c.book} <span className="text-xs font-bold opacity-70">• {c.fa}</span></div>
            <div className="mt-2 font-en font-bold leading-8" dir="ltr" style={{ textAlign: "left" }}>{c.lines.map((l, i) => <div key={i}>{l}</div>)}</div>
            <SpeakButtons text={c.lines.join(" ")} variant="ghost" className="mt-3" usLabel="🇺🇸 پخش آهنگ" gbLabel="🇬🇧 پخش آهنگ" />
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-3xl bg-amber-50 border border-amber-200 p-5 text-[13px] leading-7">👩‍🏫 <b>روش تدریس:</b> اول فقط صدای ترکیب را بگو (مثل sss برای sh)، بعد مثال را بخش‌بخش بخوان: <span className="font-en font-bold" dir="ltr">f-i-sh → fish!</span> هر روز ۵ دقیقه فونیکس = روان‌خوانی تضمینی 📖</div>
    </div>
  );
}
