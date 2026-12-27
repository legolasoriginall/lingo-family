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

const SHORT_VOWELS: { t: string; fa: string; tip: string; ex: [string, string, string][] }[] = [
  { t: "a", fa: "صدای کوتاه /æ/ — مثل «اَ»", tip: "دهان باز و زبان پایین", ex: [["cat", "🐱", "گربه"], ["bag", "🎒", "کیف"], ["map", "🗺️", "نقشه"]] },
  { t: "e", fa: "صدای کوتاه /e/ — مثل «اِ»", tip: "لب‌ها کمی کشیده", ex: [["bed", "🛏️", "تخت"], ["pen", "🖊️", "خودکار"], ["red", "🔴", "قرمز"]] },
  { t: "i", fa: "صدای کوتاه /ɪ/ — مثل «ای» کوتاه", tip: "بین «ای» و «اِ»", ex: [["sit", "🪑", "نشستن"], ["fish", "🐟", "ماهی"], ["milk", "🥛", "شیر"]] },
  { t: "o", fa: "صدای کوتاه /ɒ/ — مثل «اُ»", tip: "لب‌ها گرد، دهان باز", ex: [["hot", "🔥", "داغ"], ["dog", "🐶", "سگ"], ["box", "📦", "جعبه"]] },
  { t: "u", fa: "صدای کوتاه /ʌ/ — مثل «آ» کوتاه", tip: "دهان شل و کوتاه", ex: [["cup", "☕", "فنجان"], ["bus", "🚌", "اتوبوس"], ["sun", "☀️", "خورشید"]] },
];

const LONG_VOWELS: { t: string; fa: string; tip: string; ex: [string, string, string][] }[] = [
  { t: "a_e", fa: "صدای بلند /eɪ/ — مثل «اِی»", tip: "e آخر خوانده نمی‌شود ولی مصوت را بلند می‌کند", ex: [["cake", "🎂", "کیک"], ["name", "🏷️", "اسم"], ["game", "🎮", "بازی"]] },
  { t: "e_e", fa: "صدای بلند /iː/ — مثل «ای» کشیده", tip: "e آخر جادویی", ex: [["these", "👉", "این‌ها"], ["scene", "🎬", "صحنه"], ["theme", "🎨", "مضمون"]] },
  { t: "i_e", fa: "صدای بلند /aɪ/ — مثل «آی»", tip: "i + صامت + e", ex: [["bike", "🚲", "دوچرخه"], ["kite", "🪁", "بادبادک"], ["time", "⏰", "زمان"]] },
  { t: "o_e", fa: "صدای بلند /əʊ/ — مثل «اُو»", tip: "o + صامت + e", ex: [["home", "🏠", "خانه"], ["nose", "👃", "بینی"], ["stone", "🪨", "سنگ"]] },
  { t: "u_e", fa: "صدای بلند /juː/ — مثل «یو»", tip: "u + صامت + e", ex: [["cube", "🧊", "مکعب"], ["tube", "🧪", "لوله"], ["cute", "🥰", "بانمک"]] },
];

const ED_SOUNDS: { t: string; when: string; ex: [string, string][] }[] = [
  { t: "/ɪd/ «اید»", when: "بعد از صدای t یا d", ex: [["wanted", "خواست"], ["needed", "نیاز داشت"], ["visited", "دیدار کرد"]] },
  { t: "/t/ «ت»", when: "بعد از صداهای بی‌واک مثل p, k, f, s, sh, ch", ex: [["worked", "کار کرد"], ["watched", "تماشا کرد"], ["stopped", "ایستاد"]] },
  { t: "/d/ «د»", when: "بعد از صداهای واک‌دار و همهٔ مصوت‌ها", ex: [["played", "بازی کرد"], ["opened", "باز کرد"], ["called", "زنگ زد"]] },
];

const S_SOUNDS: { t: string; when: string; ex: [string, string][] }[] = [
  { t: "/ɪz/ «ایز»", when: "بعد از s, z, sh, ch, x, ge/ce", ex: [["buses", "اتوبوس‌ها"], ["watches", "ساعت‌ها"], ["boxes", "جعبه‌ها"]] },
  { t: "/s/ «س»", when: "بعد از صداهای بی‌واک مثل p, t, k, f", ex: [["books", "کتاب‌ها"], ["cats", "گربه‌ها"], ["cups", "فنجان‌ها"]] },
  { t: "/z/ «ز»", when: "بعد از صداهای واک‌دار و مصوت‌ها", ex: [["dogs", "سگ‌ها"], ["plays", "بازی‌ها"], ["keys", "کلیدها"]] },
];

const STRESS: { word: string; fa: string; tip: string }[] = [
  { word: "REcord / reCORD", fa: "اسم: ضبط — فعل: ضبط کردن", tip: "اسم تکیه روی هجای اول، فعل روی هجای دوم" },
  { word: "PREsent / preSENT", fa: "اسم: هدیه، حال — فعل: ارائه دادن", tip: "جابه‌جایی تکیه، نقش کلمه را عوض می‌کند" },
  { word: "PROtest / proTEST", fa: "اسم: اعتراض — فعل: اعتراض کردن", tip: "همان الگوی اسم-فعل" },
  { word: "IMport / imPORT", fa: "اسم: واردات — فعل: وارد کردن", tip: "با جمله‌های واقعی تمرین کن" },
  { word: "PHOtograph / phoTOgraphy", fa: "عکس — عکاسی", tip: "پسوند -y تکیه را جابه‌جا می‌کند" },
  { word: "COMfortable", fa: "راحت", tip: "سه هجا و تکیه روی اول: KUMF-ta-bəl" },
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

      <h2 className="mt-10 font-black text-xl">🅰️ مصوت‌های کوتاه (پنج صدای پایه)</h2>
      <p className="text-xs text-slate-500 mt-1">پنج مصوت کوتاه را با مثال گوش بده و بلند تکرار کن؛ پایهٔ خواندن و تلفظ همین‌جاست.</p>
      <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {SHORT_VOWELS.map((v) => (
          <div key={v.t} className="bg-white rounded-3xl p-4 border shadow">
            <div className="flex items-center justify-between">
              <span className="font-en font-black text-3xl text-emerald-600" dir="ltr">{v.t}</span>
              <SpeakButtons text={v.ex.map(([w]) => w).join(", ")} variant="icon" />
            </div>
            <div className="text-[11px] font-bold text-slate-500 mt-1">{v.fa}</div>
            <div className="text-[10px] text-slate-400 font-bold mt-0.5">👄 {v.tip}</div>
            <div className="mt-2 space-y-1.5">
              {v.ex.map(([w, e, fa]) => (
                <div key={w} className="flex items-center justify-between gap-1 bg-slate-50 border rounded-xl px-2 py-1.5">
                  <span className="text-lg">{e}</span>
                  <span className="font-en font-bold text-[12px]" dir="ltr">{w}</span>
                  <span className="text-[10px] text-slate-500">{fa}</span>
                  <SpeakButtons text={w} variant="icon" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-10 font-black text-xl">🪄 مصوت‌های بلند با e جادویی</h2>
      <p className="text-xs text-slate-500 mt-1">e آخر خوانده نمی‌شود، ولی مصوت قبلش را از کوتاه به بلند تبدیل می‌کند: cap → cape.</p>
      <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {LONG_VOWELS.map((v) => (
          <div key={v.t} className="bg-white rounded-3xl p-4 border shadow">
            <div className="flex items-center justify-between">
              <span className="font-en font-black text-2xl text-fuchsia-600" dir="ltr">{v.t}</span>
              <SpeakButtons text={v.ex.map(([w]) => w).join(", ")} variant="icon" />
            </div>
            <div className="text-[11px] font-bold text-slate-500 mt-1">{v.fa}</div>
            <div className="text-[10px] text-slate-400 font-bold mt-0.5">💡 {v.tip}</div>
            <div className="mt-2 space-y-1.5">
              {v.ex.map(([w, e, fa]) => (
                <div key={w} className="flex items-center justify-between gap-1 bg-slate-50 border rounded-xl px-2 py-1.5">
                  <span className="text-lg">{e}</span>
                  <span className="font-en font-bold text-[12px]" dir="ltr">{w}</span>
                  <span className="text-[10px] text-slate-500">{fa}</span>
                  <SpeakButtons text={w} variant="icon" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-10 font-black text-xl">✂️ تلفظ پایانه‌های -ed و -s</h2>
      <p className="text-xs text-slate-500 mt-1">این دو پسوند پرتکرارترین تلفظ‌های اشتباه را می‌سازند؛ سه حالت هر کدام را با مثال بشنو.</p>
      <div className="mt-3 grid md:grid-cols-2 gap-4">
        <div className="bg-white rounded-3xl p-5 border shadow">
          <div className="font-black">🔹 پایانهٔ -ed (گذشته)</div>
          <div className="mt-3 space-y-3">
            {ED_SOUNDS.map((x) => (
              <div key={x.t} className="rounded-2xl bg-slate-50 border p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-en font-black text-lg text-indigo-700" dir="ltr">{x.t}</span>
                  <span className="text-[10px] font-bold text-slate-500">{x.when}</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {x.ex.map(([w, fa]) => (
                    <span key={w} className="inline-flex items-center gap-1 bg-white border rounded-xl px-2 py-1">
                      <span className="font-en font-bold text-[12px]" dir="ltr">{w}</span>
                      <span className="text-[10px] text-slate-500">{fa}</span>
                      <SpeakButtons text={w} variant="icon" />
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-3xl p-5 border shadow">
          <div className="font-black">🔹 پایانهٔ -s (جمع و سوم شخص)</div>
          <div className="mt-3 space-y-3">
            {S_SOUNDS.map((x) => (
              <div key={x.t} className="rounded-2xl bg-slate-50 border p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-en font-black text-lg text-teal-700" dir="ltr">{x.t}</span>
                  <span className="text-[10px] font-bold text-slate-500">{x.when}</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {x.ex.map(([w, fa]) => (
                    <span key={w} className="inline-flex items-center gap-1 bg-white border rounded-xl px-2 py-1">
                      <span className="font-en font-bold text-[12px]" dir="ltr">{w}</span>
                      <span className="text-[10px] text-slate-500">{fa}</span>
                      <SpeakButtons text={w} variant="icon" />
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <h2 className="mt-10 font-black text-xl">🎯 تکیهٔ واژه (کدام هجا بلندتر؟)</h2>
      <p className="text-xs text-slate-500 mt-1">در انگلیسی هر واژه یک هجای تکیه‌دار دارد؛ جابه‌جایی تکیه، معنا یا نقش کلمه را عوض می‌کند.</p>
      <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {STRESS.map((x) => (
          <div key={x.word} className="bg-white rounded-2xl p-4 border shadow">
            <div className="flex items-center justify-between gap-2">
              <span className="font-en font-black text-[15px] text-indigo-700" dir="ltr">{x.word}</span>
              <SpeakButtons text={x.word.replace(" / ", ", ")} variant="icon" />
            </div>
            <div className="text-[12px] font-black mt-1">{x.fa}</div>
            <div className="text-[11px] text-slate-500 leading-5 mt-0.5">{x.tip}</div>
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
