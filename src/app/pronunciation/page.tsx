"use client";
import { useState } from "react";
import Link from "next/link";

import { AccentToggle, SpeakButtons } from "@/components/speak";
const VOWELS: { t: string; fa: string; ex: [string, string][] }[] = [
  { t: "iː", fa: "مصوت بلند «ای»", ex: [["see", "👁️"], ["tree", "🌳"], ["green", "🟢"]] },
  { t: "ɪ", fa: "مصوت کوتاه «ای» (شبیه i در «bit»)", ex: [["sit", "🪑"], ["big", "🐘"], ["this", "👉"]] },
  { t: "e", fa: "مصوت «اِ» (مثل e در bed)", ex: [["bed", "🛏️"], ["red", "🟥"], ["pen", "🖊️"]] },
  { t: "æ", fa: "مصوت «آ» باز (مثل a در cat)", ex: [["cat", "🐱"], ["apple", "🍎"], ["man", "👨"]] },
  { t: "ɑː", fa: "مصوت «آ» بلند (مثل a in father)", ex: [["father", "👨"], ["car", "🚗"], ["park", "🌳"]] },
  { t: "ɒ / ɔː", fa: "مصوت «اُ» (مثل o in hot / more)", ex: [["hot", "🔥"], ["dog", "🐶"], ["more", "➕"]] },
  { t: "uː", fa: "مصوت بلند «او»", ex: [["food", "🍎"], ["moon", "🌙"], ["blue", "💙"]] },
  { t: "ʊ", fa: "مصوت کوتاه «او»", ex: [["book", "📖"], ["good", "👍"], ["look", "👀"]] },
  { t: "ʌ", fa: "مصوت «آ» کوتاه (مثل u in cup)", ex: [["cup", "🥤"], ["bus", "🚌"], ["love", "❤️"]] },
  { t: "ɜː", fa: "مصوت «اِر» (مثل er in bird)", ex: [["bird", "🐦"], ["girl", "👧"], ["work", "💼"]] },
];

const DIPHTHONGS: { t: string; fa: string; ex: [string, string][] }[] = [
  { t: "eɪ", fa: "«اِ-ای» (مثل a in day)", ex: [["day", "☀️"], ["name", "👤"], ["play", "🎮"]] },
  { t: "aɪ", fa: "«آ-ای» (مثل i in my)", ex: [["my", "🧍"], ["time", "⏰"], ["like", "❤️"]] },
  { t: "ɔɪ", fa: "«اُ-ای» (مثل oy in boy)", ex: [["boy", "👦"], ["toy", "🧸"], ["enjoy", "😊"]] },
  { t: "oʊ", fa: "«اُو-اُ» (مثل o in go)", ex: [["go", "🚶"], ["home", "🏠"], ["open", "🚪"]] },
  { t: "aʊ", fa: "«آ-او» (مثل ou in out)", ex: [["out", "🚪"], ["house", "🏠"], ["now", "⏰"]] },
  { t: "ɪə / eə", fa: "«اِ-ر» (مثل air / ear)", ex: [["air", "🌬️"], ["hair", "💇"], ["bear", "🐻"]] },
  { t: "ʊə", fa: "«او-ر» (مثل uur in pure)", ex: [["pure", "💧"], ["tour", "✈️"], ["cure", "💊"]] },
];

const CONSONANTS: { t: string; fa: string; ex: [string, string][] }[] = [
  { t: "p", fa: "بی‌صدا، با هوا (pen)", ex: [["pen", "🖊️"], ["pig", "🐷"], ["pizza", "🍕"]] },
  { t: "b", fa: "زنگ‌دار، بدون هوا (bag)", ex: [["bag", "🎒"], ["boy", "👦"], ["ball", "⚽"]] },
  { t: "t", fa: "بی‌صدا، با هوا (top)", ex: [["top", "🎩"], ["table", "🍽️"], ["tea", "☕"]] },
  { t: "d", fa: "زنگ‌دار، بدون هوا (dog)", ex: [["dog", "🐶"], ["day", "☀️"], ["door", "🚪"]] },
  { t: "k", fa: "بی‌صدا، با هوا (cat)", ex: [["cat", "🐱"], ["key", "🔑"], ["kite", "🪁"]] },
  { t: "g", fa: "زنگ‌دار، بدون هوا (go)", ex: [["go", "🚶"], ["garden", "🌷"], ["girl", "👧"]] },
  { t: "f", fa: "بی‌صدا، با هوا (fan)", ex: [["fan", "🌀"], ["fish", "🐟"], ["food", "🍎"]] },
  { t: "v", fa: "زنگ‌دار، با هوا (van)", ex: [["van", "🚐"], ["very", "😊"], ["love", "❤️"]] },
  { t: "s", fa: "بی‌صدا (sun)", ex: [["sun", "☀️"], ["sea", "🌊"], ["sister", "👧"]] },
  { t: "z", fa: "زنگ‌دار (zoo)", ex: [["zoo", "🦁"], ["zebra", "🦓"], ["bus", "🚌"]] },
  { t: "ʃ", fa: "«ش» (she)", ex: [["she", "👩"], ["shoe", "👟"], ["shop", "🛒"]] },
  { t: "ʒ", fa: "«ژ» (measure)", ex: [["measure", "📏"], ["vision", "👁️"], ["usually", "😊"]] },
  { t: "tʃ", fa: "«چ» (chair)", ex: [["chair", "💺"], ["chicken", "🐔"], ["cheese", "🧀"]] },
  { t: "dʒ", fa: "«ج» (jump)", ex: [["jump", "🤸"], ["juice", "🧃"], ["orange", "🍊"]] },
  { t: "m", fa: "«م» (moon)", ex: [["moon", "🌙"], ["mother", "👩"], ["mouse", "🐭"]] },
  { t: "n", fa: "«ن» (nose)", ex: [["nose", "👃"], ["name", "👤"], ["nine", "9️⃣"]] },
  { t: "ŋ", fa: "«نگ» (sing)", ex: [["sing", "🎤"], ["song", "🎵"], ["long", "📏"]] },
  { t: "l", fa: "«ل» (light)", ex: [["light", "💡"], ["leaf", "🍃"], ["love", "❤️"]] },
  { t: "r", fa: "«ر» (red)", ex: [["red", "🟥"], ["rain", "🌧️"], ["river", "🏞️"]] },
  { t: "j", fa: "«ی» (yes)", ex: [["yes", "✅"], ["yellow", "💛"], ["you", "🧍"]] },
  { t: "h", fa: "«ه» (hat)", ex: [["hat", "🎩"], ["house", "🏠"], ["hello", "👋"]] },
  { t: "w", fa: "«و» (we)", ex: [["we", "👥"], ["water", "💧"], ["window", "🪟"]] },
  { t: "θ", fa: "«ث» (think)", ex: [["think", "🧠"], ["three", "3️⃣"], ["mouth", "👄"]] },
  { t: "ð", fa: "«ذ» (this)", ex: [["this", "👉"], ["that", "👈"], ["mother", "👩"]] },
  { t: "tʃ / dʒ", fa: "«چ / ج» در وسط کلمه", ex: [["much", "🧮"], ["bridge", "🌉"], ["beach", "🏖️"]] },
];

const MINIMAL_PAIRS: { a: string; b: string; fa: string }[] = [
  { a: "ship", b: "sheep", fa: "کوتاه/بلند i" },
  { a: "bit", b: "beat", fa: "کوتاه/بلند i" },
  { a: "cut", b: "cat", fa: "u / æ" },
  { a: "full", b: "fool", fa: "کوتاه/بلند u" },
  { a: "bad", b: "bed", fa: "æ / e" },
  { a: "sin", b: "seen", fa: "k / n" },
  { a: "light", b: "right", fa: "l / r" },
  { a: "thin", b: "sin", fa: "θ / s" },
  { a: "this", b: "dis", fa: "ð / d" },
  { a: "west", b: "vest", fa: "w / v" },
];

const DRILLS: { t: string; fa: string; ex: string[] }[] = [
  { t: "گفت‌وگو با آینه", fa: "۵ دقیقه: دهان و لب‌هایت را در آینه ببین و جمله‌های پایه را بگو.", ex: ["I am fine.", "This is a book.", "My name is Sam."] },
  { t: "تکیه (stress)", fa: "کلمه با تکیه را بلندتر و کشیده‌تر بگو: pho-TO-graph.", ex: ["pho-TO-graph", "com-PU-ter", "ba-NA-na"] },
  { t: "کلمات را به هم بچسبان", fa: "در مکالمه طبیعی کلمات چسبیده می‌شوند: a-napple.", ex: ["an apple", "a cup of tea", "what are you doing?"] },
  { t: "گوش و تکرار (shadowing)", fa: "۲ دقیقه یک فایل گوش بده و دقیقاً با همان لحن تکرار کن.", ex: ["Hello, how are you?", "See you tomorrow!"] },
  { t: "ضبط و مقایسه", fa: "جمله را ضبط کن، بعد با فایل اصلی مقایسه کن و اصلاح کن.", ex: ["I like coffee.", "She is my sister."] },
];

export default function Pronunciation() {
  const [tab, setTab] = useState<"vowels" | "diphthongs" | "consonants">("vowels");
  const data = tab === "vowels" ? VOWELS : tab === "diphthongs" ? DIPHTHONGS : CONSONANTS;
  const title = tab === "vowels" ? "🅰️ مصوت‌ها (صداهای بدون عبور هوا)" : tab === "diphthongs" ? "🅱️ دیفثونگ‌ها (دو صدا در یک حرف)" : "🅲️ نونس‌ها (صداهای عبور هوا)";

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🔊 تلفظ کامل انگلیسی</h1>
      <p className="text-center text-slate-500 text-sm mt-1">
        صداهای انگلیسی را بشناس، با مثال‌ها تکرار کن و با جفت‌های حداقلی تفاوت‌ها را بشنو • روی هر کارت بزن تا تلفظ شود
      </p>
      <div className="mt-4 max-w-2xl mx-auto bg-white border border-indigo-100 rounded-2xl p-3 flex items-center justify-between gap-3 flex-wrap shadow-sm">
        <div className="text-[12px] font-bold text-slate-600">🎙️ <b>دو لحجه در کل سایت:</b> هر جا صدای انگلیسی پخش می‌شود، 🇺🇸 آمریکایی و 🇬🇧 بریتانیایی را جداگانه بشنو. برای پخش خودکار (بازی، دیکته، داستان) لحجه پیش‌فرضت را اینجا انتخاب کن:</div>
        <AccentToggle showLabel />
      </div>

      {/* tabs */}
      <div className="mt-5 flex gap-2 justify-center flex-wrap">
        {(["vowels", "diphthongs", "consonants"] as const).map((k) => (
          <button key={k} onClick={() => setTab(k)} className={`px-5 py-2.5 rounded-2xl font-black text-sm ${tab === k ? "btn-magic text-white" : "bg-white border"}`}>
            {k === "vowels" ? "🅰️ مصوت‌ها" : k === "diphthongs" ? "🅱️ دیفثونگ‌ها" : "🅲️ نونس‌ها"}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-3xl bg-gradient-to-l from-indigo-600 to-fuchsia-600 text-white p-5">
        <div className="font-black text-lg">{title}</div>
        <div className="text-[13px] opacity-90 mt-1 leading-7">
          {tab === "vowels" && "مصوت‌ها بدون عبور هوا از دهان می‌روند. طول مصوت‌ها فرق مهمی می‌سازد: ship/sheep و bit/beat."}
          {tab === "diphthongs" && "دیفثونگ یعنی یک صدا که در میانه به صدا دیگر تبدیل می‌شود؛ مثل aɪ در «my»."}
          {tab === "consonants" && "نونس‌ها هوا را از دهان یا بینی عبور می‌دهند. تفاوت بی‌صدا/زنگ‌دار (p/b، f/v) را با گلو حس کن."}
        </div>
      </div>

      <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {data.map((d) => (
          <div key={d.t} className="bg-white rounded-3xl p-4 border shadow">
            <div className="flex items-center justify-between">
              <span className="font-en font-black text-3xl text-indigo-600" dir="ltr">{d.t}</span>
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

      {/* minimal pairs */}
      <h2 className="mt-10 font-black text-xl text-center">🧩 جفت‌های حداقلی (تفاوت صداها)</h2>
      <p className="text-center text-xs text-slate-500 mt-1">این دو کلمه تقریباً یکسان خوانده می‌شوند؛ با گوش دادن دقیق تفاوت را پیدا کن.</p>
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
        {MINIMAL_PAIRS.map((p, i) => (
          <div key={i} className="bg-white rounded-2xl border p-3 text-center">
            <div className="flex items-center justify-center gap-2 flex-wrap">
              <div className="flex items-center justify-center gap-1 flex-wrap">
                <span className="font-en font-black text-indigo-700" dir="ltr">{p.a}</span>
                <SpeakButtons text={p.a} variant="plain" />
              </div>
              <span className="text-slate-300">/</span>
              <div className="flex items-center justify-center gap-1 flex-wrap">
                <span className="font-en font-black text-fuchsia-600" dir="ltr">{p.b}</span>
                <SpeakButtons text={p.b} variant="plain" />
              </div>
            </div>
            <div className="text-[11px] text-slate-500 mt-1">{p.fa}</div>
          </div>
        ))}
      </div>

      {/* drills */}
      <h2 className="mt-10 font-black text-xl text-center">🎯 تمرین‌های عملی</h2>
      <div className="mt-4 grid sm:grid-cols-2 gap-3">
        {DRILLS.map((d, i) => (
          <div key={i} className="bg-white rounded-3xl p-5 border shadow">
            <div className="font-black">{d.t}</div>
            <div className="text-[13px] text-slate-500 leading-6 mt-1">{d.fa}</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {d.ex.map((w) => (
                <div key={w} className="text-[12px] font-black bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full" dir="ltr">
                                  <span>{w}</span> <SpeakButtons text={w} variant="plain" />
                                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* silent letters */}
      <h2 className="mt-10 font-black text-xl text-center">🤫 حروف ساکت (خوانده نمی‌شوند)</h2>
      <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {[
          { t: "kn", fa: "k ساکت است", ex: ["know", "knife", "knock"] },
          { t: "wr", fa: "w ساکت است", ex: ["write", "wrong", "wrist"] },
          { t: "mb", fa: "b ساکت است", ex: ["lamb", "thumb", "climb"] },
          { t: "gh", fa: "gh ساکت است", ex: ["night", "light", "high"] },
          { t: "lk", fa: "l ساکت است", ex: ["walk", "talk", "chalk"] },
          { t: "gn", fa: "g ساکت است", ex: ["sign", "foreign", "design"] },
        ].map((x, i) => (
          <div key={i} className="bg-white rounded-2xl border p-4">
            <div className="flex items-center justify-between">
              <span className="font-en font-black text-2xl text-rose-500" dir="ltr">{x.t}</span>
              <SpeakButtons text={x.ex[0]} />
            </div>
            <div className="text-[11px] text-slate-500 mt-1">{x.fa}</div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {x.ex.map((w) => (
                <div key={w} className="text-[12px] font-en font-bold bg-slate-50 px-2.5 py-1 rounded-lg flex items-center gap-1" dir="ltr">
                                  <span>{w}</span><SpeakButtons text={w} variant="plain" />
                                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* 30-day plan */}
      <h2 className="mt-10 font-black text-xl text-center">🗓️ برنامه ۳۰ روزه تلفظ</h2>
      <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {Array.from({ length: 30 }, (_, i) => {
          const day = i + 1;
          const focus = [VOWELS[i % VOWELS.length].t, DIPHTHONGS[i % DIPHTHONGS.length].t, CONSONANTS[i % CONSONANTS.length].t, "minimal pairs", "shadowing", "silent letters"][i % 6];
          return (
            <div key={i} className="bg-white rounded-2xl border p-3 flex items-center gap-3">
              <span className="text-2xl">{day <= 10 ? "🌱" : day <= 20 ? "🌿" : "🌳"}</span>
              <div className="flex-1">
                <div className="text-[11px] font-black text-slate-400">روز {day}</div>
                <div className="text-[13px] font-black">{focus}</div>
              </div>
              <SpeakButtons text={String(day)} usLabel={`🇺🇸 ${day}`} gbLabel={`🇬🇧 ${day}`} />
            </div>
          );
        })}
      </div>

      {/* links */}
      <div className="mt-10 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/pronunciation/practice" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">🎙️ تمرین تلفظ با صدا</Link>
        <Link href="/phonics" className="px-6 py-3 rounded-2xl bg-white border font-black">🔤 فونیکس کامل</Link>
        <Link href="/beginner" className="px-6 py-3 rounded-2xl bg-white border font-black">🚀 راهنمای صفر تا صد</Link>
        <Link href="/tutor" className="px-6 py-3 rounded-2xl bg-white border font-black">🦉 از معلم بپرس</Link>
      </div>
    </div>
  );
}
