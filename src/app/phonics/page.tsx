"use client";
import { speak } from "@/lib/client";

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
          <button key={l} onClick={() => { speak(l); setTimeout(() => speak(w), 700); }} className="bg-white rounded-2xl p-3 border shadow card-hover text-center">
            <div className="font-en font-black text-3xl text-indigo-600">{l}<span className="text-lg text-slate-300">{l.toLowerCase()}</span></div>
            <div className="text-3xl mt-1">{e}</div>
            <div className="font-en font-bold text-sm" dir="ltr">{w}</div>
          </button>
        ))}
      </div>

      <h2 className="mt-10 font-black text-xl">🧩 ترکیب‌های مهم (صداهای دوحرفی)</h2>
      <p className="text-xs text-slate-500 mt-1">راز روان‌خوانی همین‌هاست! هر ترکیب را گوش بده و مثال‌هایش را تکرار کن.</p>
      <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {DIGRAPHS.map((d) => (
          <div key={d.t} className="bg-white rounded-3xl p-5 border shadow">
            <div className="flex items-center justify-between">
              <span className="font-en font-black text-3xl text-fuchsia-600" dir="ltr">{d.t}</span>
              <button onClick={() => speak(d.t)} className="px-3 py-1.5 rounded-xl bg-fuchsia-50 text-xs font-black">🔊 صدا</button>
            </div>
            <div className="text-[11px] font-bold text-slate-500 mt-1">{d.fa}</div>
            <div className="mt-2 flex gap-2">
              {d.ex.map(([w, e]) => (
                <button key={w} onClick={() => speak(w)} className="flex-1 bg-slate-50 border rounded-2xl py-2 text-center hover:border-indigo-300">
                  <span className="text-2xl block">{e}</span><span className="font-en font-bold text-sm" dir="ltr">{w}</span>
                </button>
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
              <button onClick={() => speak(d.ex[0][0])} className="px-3 py-1.5 rounded-xl bg-slate-100 text-xs font-black">🔊 مثال</button>
            </div>
            <div className="text-[11px] font-bold text-slate-500 mt-1">{d.fa}</div>
            <div className="mt-2 flex gap-2">
              {d.ex.map(([w, e]) => (
                <button key={w} onClick={() => speak(w)} className="flex-1 bg-slate-50 border rounded-2xl py-2 text-center hover:border-indigo-300">
                  <span className="text-2xl block">{e}</span><span className="font-en font-bold text-sm" dir="ltr">{w}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-10 font-black text-xl">😜 تله‌های تلفظی (جفت‌های گیج‌کننده!)</h2>
      <p className="text-xs text-slate-500 mt-1">این جفت‌ها فقط در یک صدا فرق دارند — گوش بده، تکرار کن، بعد حدس بزن کدام است!</p>
      <div className="mt-3 grid sm:grid-cols-2 gap-3">
        {[
          ["sit", "seat", "💺", "نشستن", "صندلی"], ["live", "leave", "🏠", "زندگی کردن", "ترک کردن"],
          ["ship", "sheep", "🚢", "کشتی", "گوسفند"], ["chip", "cheap", "🍟", "چیپس", "ارزان"],
          ["fill", "feel", "🥛", "پر کردن", "احساس کردن"], ["pull", "pool", "🪢", "کشیدن", "استخر"],
          ["bit", "beat", "🍰", "گاز گرفتن", "ضربان"], ["pen", "pan", "🖊️", "خودکار", "ماهیتابه"],
          ["bed", "bad", "🛏️", "تخت", "بد"], ["man", "men", "👨", "مرد", "مردان"],
        ].map(([a, b, e, fa, fb]) => (
          <div key={a} className="bg-white rounded-3xl p-4 border shadow card-hover">
            <div className="flex items-center gap-2">
              <span className="text-3xl">{e}</span>
              <div className="flex-1">
                <div className="font-en font-black" dir="ltr" style={{ textAlign: "left" }}>
                  <button onClick={() => speak(a)} className="text-indigo-700 hover:underline">{a}</button>
                  <span className="text-slate-300 mx-1.5">/</span>
                  <button onClick={() => speak(b)} className="text-fuchsia-600 hover:underline">{b}</button>
                </div>
                <div className="text-[11px] text-slate-500 font-bold">{fa} ↔ {fb} • اولی کوتاه، دومی کشیده 👂</div>
              </div>
              <button onClick={() => speak(`${a}. ${b}.`)} className="px-3 py-2 rounded-xl bg-violet-50 text-xs font-black shrink-0">🔊 جفت</button>
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-10 font-black text-xl">🎵 آهنگ هر کتاب (بخوان و برقص!)</h2>
      <div className="mt-3 grid md:grid-cols-2 gap-4">
        {CHANTS.map((c) => (
          <div key={c.book} className="rounded-3xl p-6 text-white shadow" style={{ background: `linear-gradient(135deg, ${c.color}, #0f172a)` }}>
            <div className="font-black">🎵 آهنگ {c.book} <span className="text-xs font-bold opacity-70">• {c.fa}</span></div>
            <div className="mt-2 font-en font-bold leading-8" dir="ltr" style={{ textAlign: "left" }}>{c.lines.map((l, i) => <div key={i}>{l}</div>)}</div>
            <button onClick={() => speak(c.lines.join(" "))} className="mt-3 px-5 py-2 rounded-2xl bg-white/20 font-black text-sm">🔊 پخش آهنگ</button>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-3xl bg-amber-50 border border-amber-200 p-5 text-[13px] leading-7">👩‍🏫 <b>روش تدریس:</b> اول فقط صدای ترکیب را بگو (مثل sss برای sh)، بعد مثال را بخش‌بخش بخوان: <span className="font-en font-bold" dir="ltr">f-i-sh → fish!</span> هر روز ۵ دقیقه فونیکس = روان‌خوانی تضمینی 📖</div>
    </div>
  );
}
