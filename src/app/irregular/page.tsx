"use client";
import { useState } from "react";
import Link from "next/link";
import { speak } from "@/lib/client";

type V = { b: string; p: string; pp: string; fa: string };

const VERBS: V[] = [
  { b: "be", p: "was/were", pp: "been", fa: "بودن" },
  { b: "have", p: "had", pp: "had", fa: "داشتن" },
  { b: "do", p: "did", pp: "done", fa: "انجام دادن" },
  { b: "go", p: "went", pp: "gone", fa: "رفتن" },
  { b: "get", p: "got", pp: "got", fa: "گرفتن" },
  { b: "make", p: "made", pp: "made", fa: "ساختن" },
  { b: "say", p: "said", pp: "said", fa: "گفتن" },
  { b: "come", p: "came", pp: "come", fa: "آمدن" },
  { b: "see", p: "saw", pp: "seen", fa: "دیدن" },
  { b: "take", p: "took", pp: "taken", fa: "بردن" },
  { b: "eat", p: "ate", pp: "eaten", fa: "خوردن" },
  { b: "drink", p: "drank", pp: "drunk", fa: "نوشیدن" },
  { b: "write", p: "wrote", pp: "written", fa: "نوشتن" },
  { b: "read", p: "read", pp: "read", fa: "خواندن" },
  { b: "speak", p: "spoke", pp: "spoken", fa: "صحبت کردن" },
  { b: "run", p: "ran", pp: "run", fa: "دویدن" },
  { b: "swim", p: "swam", pp: "swum", fa: "شنا کردن" },
  { b: "sing", p: "sang", pp: "sung", fa: "آواز خواندن" },
  { b: "fly", p: "flew", pp: "flown", fa: "پرواز کردن" },
  { b: "drive", p: "drove", pp: "driven", fa: "رانندگی کردن" },
  { b: "buy", p: "bought", pp: "bought", fa: "خریدن" },
  { b: "bring", p: "brought", pp: "brought", fa: "آوردن" },
  { b: "think", p: "thought", pp: "thought", fa: "فکر کردن" },
  { b: "teach", p: "taught", pp: "taught", fa: "یاد دادن" },
  { b: "catch", p: "caught", pp: "caught", fa: "گرفتن" },
  { b: "feel", p: "felt", pp: "felt", fa: "احساس کردن" },
  { b: "sleep", p: "slept", pp: "slept", fa: "خوابیدن" },
  { b: "keep", p: "kept", pp: "kept", fa: "نگه داشتن" },
  { b: "leave", p: "left", pp: "left", fa: "ترک کردن" },
  { b: "meet", p: "met", pp: "met", fa: "ملاقات کردن" },
  { b: "pay", p: "paid", pp: "paid", fa: "پرداخت کردن" },
  { b: "put", p: "put", pp: "put", fa: "گذاشتن" },
  { b: "cut", p: "cut", pp: "cut", fa: "بریدن" },
  { b: "sit", p: "sat", pp: "sat", fa: "نشستن" },
  { b: "stand", p: "stood", pp: "stood", fa: "ایستادن" },
  { b: "win", p: "won", pp: "won", fa: "بردن" },
  { b: "lose", p: "lost", pp: "lost", fa: "باختن" },
  { b: "break", p: "broke", pp: "broken", fa: "شکستن" },
  { b: "choose", p: "chose", pp: "chosen", fa: "انتخاب کردن" },
  { b: "forget", p: "forgot", pp: "forgotten", fa: "فراموش کردن" },
];

export default function IrregularPage() {
  const [q, setQ] = useState("");
  const list = VERBS.filter((v) => !q.trim() || (v.b + v.p + v.pp + v.fa).toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">📕 ۴۰ فعل بی‌قاعده پرکاربرد</h1>
      <p className="text-center text-slate-500 text-sm mt-1">قلب گذشته ساده! go-went-gone — با تلفظ 🔊</p>
      <div className="mt-5 max-w-xl mx-auto">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="جست‌وجو... مثل go یا رفتن" className="w-full px-5 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow text-sm" />
      </div>
      <div className="mt-5 grid sm:grid-cols-2 gap-2">
        {list.map((v) => (
          <div key={v.b} className="bg-white rounded-2xl border p-3.5 shadow card-hover flex items-center gap-2">
            <div className="flex-1 min-w-0">
              <div className="font-en font-black text-indigo-700" dir="ltr" style={{ textAlign: "left" }}>{v.b} – {v.p} – {v.pp}</div>
              <div className="text-xs font-black mt-0.5">{v.fa}</div>
            </div>
            <button onClick={() => speak(`${v.b}. ${v.p}. ${v.pp}.`)} title="تلفظ هر سه شکل" className="w-9 h-9 rounded-xl bg-blue-50 shrink-0">🔊</button>
          </div>
        ))}
      </div>
      {list.length === 0 && <p className="text-center text-slate-400 font-bold mt-8">فعلی پیدا نشد 🔍</p>}
      <div className="mt-8 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/tenses" className="px-6 py-3 rounded-2xl bg-white border font-black">🕰️ زمان‌ها</Link>
        <Link href="/tutor" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">تمرین با معلم 🦉</Link>
      </div>
    </div>
  );
}
