"use client";
import { useState } from "react";
import Link from "next/link";
import { speak } from "@/lib/client";

type M = { wrong: string; right: string; fa: string; tip: string };

const MISTAKES: M[] = [
  { wrong: "I am agree.", right: "I agree.", fa: "agree خودش فعل است و am نمی‌خواهد.", tip: "مثل: I agree with you." },
  { wrong: "more better", right: "better", fa: "better خودش تفضیلی است؛ more اضافه است.", tip: "مثل: This is better." },
  { wrong: "I have 10 years old.", right: "I am 10 years old.", fa: "سن را با am می‌گوییم نه have.", tip: "کوتاهش: I'm 10." },
  { wrong: "He go to school.", right: "He goes to school.", fa: "سوم شخص مفرد s می‌گیرد.", tip: "she / he / it + s" },
  { wrong: "She don't like it.", right: "She doesn't like it.", fa: "سوم شخص: doesn't نه don't.", tip: "He doesn't, She doesn't" },
  { wrong: "informations", right: "information", fa: "غیرقابل شمارش است؛ جمع ندارد.", tip: "a lot of information" },
  { wrong: "advices", right: "advice", fa: "توصیه هم غیرقابل شمارش است.", tip: "some good advice" },
  { wrong: "furnitures", right: "furniture", fa: "مبلمان جمع ندارد.", tip: "a lot of furniture" },
  { wrong: "at the morning", right: "in the morning", fa: "با morning/afternoon/evening از in استفاده کن.", tip: "فقط night با at می‌آید: at night" },
  { wrong: "married with Sara", right: "married to Sara", fa: "ازدواج کردن با to می‌آید.", tip: "She is married to Ali." },
  { wrong: "depend of you", right: "depend on you", fa: "حرف اضافه depend همیشه on است.", tip: "It depends on the weather." },
  { wrong: "interested for music", right: "interested in music", fa: "علاقه‌مند با in می‌آید.", tip: "good at ولی interested in" },
  { wrong: "good in math", right: "good at math", fa: "خوب بودن در چیزی با at می‌آید.", tip: "She is good at English." },
  { wrong: "It's me's book.", right: "It's my book. / It's mine.", fa: "دو مالکیت پشت سر هم نمی‌آید.", tip: "my book = mine" },
  { wrong: "Me and Sara went.", right: "Sara and I went.", fa: "اول اسم طرف، بعد I و همیشه اول جمله I بزرگ.", tip: "Sara and I are friends." },
  { wrong: "I am boring.", right: "I am bored.", fa: "boring یعنی حوصله‌سربر! حوصله‌ام سر رفته = bored.", tip: "ed برای حس، ing برای ویژگی" },
  { wrong: "Can you borrow me money?", right: "Can you lend me money?", fa: "قرض گرفتن borrow، قرض دادن lend است.", tip: "May I borrow your pen?" },
  { wrong: "He said me hello.", right: "He said hello to me. / He told me hello.", fa: "said به to نیاز دارد؛ told مستقیم می‌آید.", tip: "say + to, tell + کس" },
  { wrong: "too happy today", right: "very happy today", fa: "too یعنی «بیش از حد» (منفی)؛ برای مثبت very بگو.", tip: "too hot ولی very happy" },
  { wrong: "There is two cats.", right: "There are two cats.", fa: "جمع با are می‌آید.", tip: "There is one, There are two" },
];

export default function MistakesPage() {
  const [q, setQ] = useState("");
  const list = MISTAKES.filter((m) => !q.trim() || (m.wrong + m.right + m.fa).toLowerCase().includes(q.trim().toLowerCase()));

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🚫 ۲۰ اشتباه رایج ما ایرانی‌ها</h1>
      <p className="text-center text-slate-500 text-sm mt-1">غلط بنویس، درست یاد بگیر! هر کارت: ❌ غلط رایج ← ✅ شکل درست + چرا</p>
      <div className="mt-5 max-w-xl mx-auto">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="جست‌وجو... مثل agree یا better" className="w-full px-5 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow text-sm" />
      </div>
      <div className="mt-6 space-y-3">
        {list.map((m, i) => (
          <div key={i} className="bg-white rounded-3xl p-5 border shadow card-hover">
            <div className="flex items-center gap-2 text-sm font-black"><span className="w-7 h-7 rounded-xl bg-rose-500 text-white grid place-items-center font-en">{i + 1}</span><span className="text-slate-400">اشتباه شماره {i + 1}</span></div>
            <div className="mt-2 font-en text-lg font-black text-rose-500 line-through" dir="ltr" style={{ textAlign: "left" }}>❌ {m.wrong}</div>
            <div className="mt-1 font-en text-xl font-black text-emerald-600" dir="ltr" style={{ textAlign: "left" }}>✅ {m.right}</div>
            <div className="mt-2 text-[13px] leading-7"><b>چرا؟</b> {m.fa}</div>
            <div className="mt-1 text-[12px] bg-amber-50 border border-amber-200 rounded-xl p-2">💡 <span className="font-en" dir="ltr">{m.tip}</span></div>
            <button onClick={() => speak(m.right)} className="mt-2 text-[11px] font-black bg-blue-50 px-3 py-1.5 rounded-full">🔊 تلفظ شکل درست</button>
          </div>
        ))}
      </div>
      {list.length === 0 && <p className="text-center text-slate-400 font-bold mt-8">موردی پیدا نشد 🔍</p>}
      <div className="mt-8 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/tutor" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">تمرین با معلم 🦉</Link>
        <Link href="/grammar" className="px-6 py-3 rounded-2xl bg-white border font-black">🧠 فهرست گرامر</Link>
      </div>
    </div>
  );
}
