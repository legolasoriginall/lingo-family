"use client";
import Link from "next/link";
import { SpeakButtons } from "@/components/speak";
const WH = [
  { w: "Who", fa: "چه کسی", use: "پرسیدن درباره آدم‌ها", ex: [{ en: "Who is she?", fa: "او کیست؟" }, { en: "Who likes apples?", fa: "چه کسی سیب دوست دارد؟" }] },
  { w: "What", fa: "چه", use: "پرسیدن درباره چیزها", ex: [{ en: "What is this?", fa: "این چیست؟" }, { en: "What do you like?", fa: "تو چه چیزی دوست داری؟" }] },
  { w: "Where", fa: "کجا", use: "پرسیدن درباره جا", ex: [{ en: "Where are you?", fa: "تو کجایی؟" }, { en: "Where is my book?", fa: "کتابم کجاست؟" }] },
  { w: "When", fa: "کی / چه وقت", use: "پرسیدن درباره زمان", ex: [{ en: "When is lunch?", fa: "ناهار کی است؟" }, { en: "When do you sleep?", fa: "کی می‌خوابی؟" }] },
  { w: "Why", fa: "چرا", use: "پرسیدن دلیل", ex: [{ en: "Why are you happy?", fa: "چرا خوشحالی؟" }, { en: "Why is she sad?", fa: "چرا او ناراحت است؟" }] },
  { w: "How", fa: "چطور", use: "پرسیدن روش و حال", ex: [{ en: "How are you?", fa: "حالت چطور است؟" }, { en: "How do you go?", fa: "چطور می‌روی؟" }] },
  { w: "Which", fa: "کدام", use: "انتخاب بین چند چیز", ex: [{ en: "Which color?", fa: "کدام رنگ؟" }, { en: "Which book is yours?", fa: "کدام کتاب مال توست؟" }] },
  { w: "Whose", fa: "مال کی", use: "پرسیدن مالکیت", ex: [{ en: "Whose bag is this?", fa: "این کیف مال کیست؟" }, { en: "Whose turn is it?", fa: "نوبت کیست؟" }] },
];

export default function WhPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">❓ ۸ کلمه پرسشی جادویی</h1>
      <p className="text-center text-slate-500 text-sm mt-1">با همین ۸ کلمه، هزاران سوال بساز و مکالمه را شروع کن! اول کلمه پرسشی، بعد بقیه جمله</p>
      <div className="mt-6 grid sm:grid-cols-2 gap-3">
        {WH.map((x) => (
          <div key={x.w} className="bg-white rounded-3xl p-5 border shadow card-hover">
            <div className="flex items-center gap-2">
              <span className="font-en font-black text-3xl text-indigo-600" dir="ltr">{x.w}</span>
              <span className="font-black">{x.fa}</span>
              <SpeakButtons text={x.w} className="mr-auto" variant="icon" />
            </div>
            <div className="text-[11px] font-bold text-slate-400 mt-0.5">🎯 {x.use}</div>
            {x.ex.map((e) => (
              <div key={e.en} className="mt-1.5 bg-slate-50 hover:border-indigo-300 border rounded-2xl p-2.5">
                              <span className="font-en font-black text-indigo-700 block" dir="ltr" style={{ textAlign: "left" }}>{e.en}</span>
                              <div className="flex items-center justify-between mt-1">
                                <span className="text-[12px] font-bold">{e.fa}</span>
                                <SpeakButtons text={e.en} />
                              </div>
                            </div>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-3xl bg-amber-50 border border-amber-200 p-4 text-[13px] leading-7">💡 <b>ترفند:</b> کلمه پرسشی همیشه اول می‌آید! <span className="font-en font-bold" dir="ltr">Where + are + you?</span> — همین الگو را با همه کلمات تمرین کن.</div>
      <div className="mt-6 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/dialogues" className="px-6 py-3 rounded-2xl bg-white border font-black">💬 مکالمه‌ها</Link>
        <Link href="/tutor" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">سوال از معلم 🦉</Link>
      </div>
    </div>
  );
}
