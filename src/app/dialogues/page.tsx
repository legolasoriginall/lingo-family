"use client";
import { useState } from "react";
import Link from "next/link";
import { speak } from "@/lib/client";

type Turn = { who: string; en: string; fa: string };
type D = { e: string; t: string; where: string; turns: Turn[] };

const DIALOGUES: D[] = [
  {
    e: "🏫", t: "صبح در مدرسه", where: "مدرسه",
    turns: [
      { who: "🧒 علی", en: "Good morning, Sara!", fa: "صبح بخیر سارا!" },
      { who: "👧 سارا", en: "Good morning, Ali! How are you?", fa: "صبح بخیر علی! حالت چطوره؟" },
      { who: "🧒 علی", en: "I'm fine, thanks! Let's go to class.", fa: "خوبم ممنون! بریم سر کلاس." },
      { who: "👧 سارا", en: "OK! Let's go!", fa: "باشه! بریم!" },
    ],
  },
  {
    e: "🏠", t: "کمک در خانه", where: "خانه",
    turns: [
      { who: "👩 مامان", en: "Please clean your room!", fa: "لطفاً اتاقت را تمیز کن!" },
      { who: "🧒 علی", en: "OK, mom! I will clean it now.", fa: "باشه مامان! الان تمیزش می‌کنم." },
      { who: "👩 مامان", en: "Thank you, my dear!", fa: "ممنون عزیزم!" },
      { who: "🧒 علی", en: "You're welcome!", fa: "خواهش می‌کنم!" },
    ],
  },
  {
    e: "🌳", t: "بازی در پارک", where: "پارک",
    turns: [
      { who: "👧 سارا", en: "Let's play football!", fa: "بیا فوتبال بازی کنیم!" },
      { who: "🧒 علی", en: "Good idea! Throw the ball!", fa: "ایده خوبیه! توپ را پرتاب کن!" },
      { who: "👧 سارا", en: "You win! Good job!", fa: "تو بردی! آفرین!" },
      { who: "🧒 علی", en: "That was fun!", fa: "خیلی خوش گذشت!" },
    ],
  },
  {
    e: "🛒", t: "خرید از فروشگاه", where: "فروشگاه",
    turns: [
      { who: "🧒 علی", en: "Excuse me! I like apples.", fa: "ببخشید! من سیب دوست دارم." },
      { who: "🧔 فروشنده", en: "Red apples or green apples?", fa: "سیب قرمز یا سیب سبز؟" },
      { who: "🧒 علی", en: "Two red apples, please.", fa: "دو تا سیب قرمز لطفاً." },
      { who: "🧔 فروشنده", en: "Here you are! Thank you!", fa: "بفرما! ممنون!" },
    ],
  },
  {
    e: "🎂", t: "تولد دوست", where: "مهمانی",
    turns: [
      { who: "👧 سارا", en: "Happy birthday, Ali!", fa: "تولدت مبارک علی!" },
      { who: "🧒 علی", en: "Thank you so much!", fa: "خیلی ممنون!" },
      { who: "👧 سارا", en: "This gift is for you.", fa: "این کادو برای توست." },
      { who: "🧒 علی", en: "Wow! I love it!", fa: "وای! عاشقشم!" },
    ],
  },
  {
    e: "🌧️", t: "هوای بارانی", where: "حیاط",
    turns: [
      { who: "👧 سارا", en: "Look! It's raining!", fa: "نگاه کن! دارد باران می‌بارد!" },
      { who: "🧒 علی", en: "Take your umbrella!", fa: "چترت را بردار!" },
      { who: "👧 سارا", en: "I like rain!", fa: "من باران را دوست دارم!" },
      { who: "🧒 علی", en: "Me too! Let's run home!", fa: "من هم! بدو بریم خانه!" },
    ],
  },
  {
    e: "🍎", t: "وقت ناهار", where: "آشپزخانه",
    turns: [
      { who: "👩 مامان", en: "Lunch is ready! Wash your hands!", fa: "ناهار آماده است! دست‌هایت را بشو!" },
      { who: "🧒 علی", en: "Yummy! I am hungry!", fa: "خوشمزه! گرسنه‌ام!" },
      { who: "👩 مامان", en: "Drink your milk too!", fa: "شیرت را هم بخور!" },
      { who: "🧒 علی", en: "Thank you for the food!", fa: "ممنون برای غذا!" },
    ],
  },
  {
    e: "🌙", t: "شب بخیر", where: "اتاق خواب",
    turns: [
      { who: "👨 بابا", en: "Time for bed! Brush your teeth!", fa: "وقت خواب است! دندان‌هایت را مسواک بزن!" },
      { who: "🧒 علی", en: "Good night, dad!", fa: "شب بخیر بابا!" },
      { who: "👨 بابا", en: "Good night! Sweet dreams!", fa: "شب بخیر! خواب‌های شیرین!" },
      { who: "🧒 علی", en: "See you tomorrow!", fa: "فردا می‌بینمت!" },
    ],
  },
];

export default function DialoguesPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">💬 ۸ مکالمه کوتاه واقعی</h1>
      <p className="text-center text-slate-500 text-sm mt-1">مثل بازی نقش! یکی را انتخاب کن، نقش‌ها را تقسیم کنید و بلند اجرا کنید 🎭</p>
      <div className="mt-6 space-y-3">
        {DIALOGUES.map((d, i) => (
          <div key={d.t} className="bg-white rounded-3xl border shadow overflow-hidden">
            <button onClick={() => setOpen(open === i ? null : i)} className="w-full p-4 flex items-center gap-3 text-right">
              <span className="text-3xl">{d.e}</span>
              <span className="flex-1"><span className="block font-black">{i + 1}. {d.t}</span><span className="block text-[11px] text-slate-400 font-bold">📍 {d.where} • {d.turns.length} جمله</span></span>
              <span className="text-slate-300 font-black">{open === i ? "▲" : "▼"}</span>
            </button>
            {open === i && (
              <div className="px-4 pb-4 space-y-2">
                {d.turns.map((t, j) => (
                  <div key={j} className="flex items-start gap-2 bg-slate-50 rounded-2xl p-3">
                    <div className="flex-1 min-w-0">
                      <div className="text-[11px] font-black text-indigo-600">{t.who}</div>
                      <div className="font-en font-black text-indigo-800" dir="ltr" style={{ textAlign: "left" }}>{t.en}</div>
                      <div className="text-[13px] font-bold">{t.fa}</div>
                    </div>
                    <button onClick={() => speak(t.en)} title="تلفظ" className="w-9 h-9 rounded-xl bg-blue-50 shrink-0">🔊</button>
                  </div>
                ))}
                <p className="text-[11px] text-slate-400 font-bold">💡 روش تمرین: اول با هم بخوانید، بعد بدون نگاه کردن اجرا کنید!</p>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-8 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/phrases" className="px-6 py-3 rounded-2xl bg-white border font-black">🗣️ جمله‌های کاربردی</Link>
        <Link href="/tutor" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">تمرین با معلم 🦉</Link>
      </div>
    </div>
  );
}
