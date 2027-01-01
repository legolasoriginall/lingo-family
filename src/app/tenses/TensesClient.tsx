"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import type { SeedBook } from "@/lib/family-types";
import { TENSES12, TENSE_GROUPS, type Tense12 } from "@/lib/tenses12";
import { faNum } from "@/lib/stats";

import { SpeakButtons } from "@/components/speak";
const LESSON_KEY: Record<string, string> = {
  "present-simple": "حال ساده",
  "present-continuous": "استمراری",
  "past-simple": "گذشته ساده",
  "future-simple": "آینده",
};

function findLesson(keyword: string, books: SeedBook[]): { href: string; title: string } {
  for (const b of books) for (const u of b.units) {
    if (u.gFa.includes(keyword)) return { href: `/learn/${b.level * 100 + u.position}`, title: `درس «${u.titleFa}» 📖` };
  }
  return { href: "/grammar", title: "فهرست گرامر 🧠" };
}

function TenseCard({ t, i, books }: { t: Tense12; i: number; books: SeedBook[] }) {
  const link = LESSON_KEY[t.id] ? findLesson(LESSON_KEY[t.id], books) : { href: "/grammar", title: "فهرست گرامر 🧠" };
  return (
    <div className="bg-white rounded-3xl p-6 border shadow card-hover">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-4xl">{t.emoji}</span>
        <div className="flex-1 min-w-0">
          <div className="font-black text-lg">{i}. {t.fa}</div>
          <div className="font-en text-xs text-slate-400 font-bold" dir="ltr" style={{ textAlign: "left" }}>{t.en}</div>
        </div>
        <span className="text-[11px] font-black bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full">{t.group}</span>
        <span className="text-[11px] font-black bg-amber-50 text-amber-800 px-2.5 py-1 rounded-full font-en" dir="ltr">{t.level}</span>
      </div>

      <div className="mt-3 rounded-2xl bg-indigo-50 p-3 text-[13px] space-y-1">
        <div><b>✅ مثبت:</b> <span className="font-en font-black text-indigo-800" dir="ltr">{t.formula.pos}</span></div>
        <div><b>❌ منفی:</b> <span className="font-en font-black text-indigo-800" dir="ltr">{t.formula.neg}</span></div>
        <div><b>❓ سؤال:</b> <span className="font-en font-black text-indigo-800" dir="ltr">{t.formula.q}</span></div>
      </div>

      <div className="mt-3 text-[13px] text-slate-600 leading-7">
        <div className="font-black text-slate-700">🎯 کاربرد:</div>
        <ul className="list-disc pr-5 space-y-1">
          {t.use.map((u, idx) => {
            const cut = u.indexOf(": ");
            const fa = cut < 0 ? u : u.slice(0, cut);
            const en = cut < 0 ? "" : u.slice(cut + 2);
            return (
              <li key={idx}>
                <span>{fa}:</span>
                {en && <span className="block font-en font-bold text-slate-700" dir="ltr" style={{ textAlign: "left" }}>{en}</span>}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-2 flex gap-1.5 flex-wrap">
        {t.keys.map((k) => (
          <span key={k} className="text-[11px] font-black bg-amber-50 text-amber-800 px-2.5 py-1 rounded-full font-en" dir="ltr">🔑 {k}</span>
        ))}
      </div>

      <div className="mt-3 space-y-1.5">
        {t.examples.map((x) => (
          <div key={x.en} className="flex items-center gap-2 bg-slate-50 rounded-2xl p-2.5">
            <div className="flex-1 min-w-0">
              <div className="font-en font-black text-indigo-700" dir="ltr" style={{ textAlign: "left" }}>{x.en}</div>
              <div className="text-[13px] font-bold">{x.fa}</div>
            </div>
            <SpeakButtons text={x.en} variant="icon" />
          </div>
        ))}
      </div>

      <div className="mt-2 text-[12px] bg-rose-50 border border-rose-200 rounded-xl p-2">🚫 {t.mistake}</div>
      <div className="mt-2 text-[12px] bg-emerald-50 border border-emerald-200 rounded-xl p-2">💡 {t.tip}</div>
      <Link href={link.href} className="mt-3 inline-block text-[12px] font-black text-indigo-600">{link.title} ←</Link>
    </div>
  );
}

export default function TensesClient({ books }: { books: SeedBook[] }) {
  const [group, setGroup] = useState<string>("همه");
  const [lv, setLv] = useState<string>("همه");
  const list = useMemo(
    () => TENSES12.filter((t) => (group === "همه" || t.group === group) && (lv === "همه" || t.level === lv)),
    [group, lv],
  );
  const levels = ["همه", "A1", "A2", "B1", "B2"];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🕰️ {faNum(TENSES12.length)} زمان انگلیسی — از صفر تا پیشرفته</h1>
      <p className="text-center text-slate-500 text-sm mt-1">فرمول مثبت/منفی/سؤال + کاربرد + مثال با تلفظ + اشتباه رایج. با ۴ زمانِ اول ۸۰٪ حرف‌های روزمره را می‌زنی و با ۱۲ زمان، کامل می‌شوی!</p>

      <div className="mt-5 flex gap-2 justify-center flex-wrap text-sm font-black">
        {TENSE_GROUPS.map((g) => (
          <button key={g} onClick={() => setGroup(g)} className={`px-4 py-2 rounded-full border ${group === g ? "btn-magic text-white" : "bg-white"}`}>
            {g === "همه" ? `همه (${faNum(TENSES12.length)})` : `${g} (${faNum(TENSES12.filter((t) => t.group === g).length)})`}
          </button>
        ))}
      </div>
      <div className="mt-2 flex gap-2 justify-center flex-wrap text-xs font-black">
        {levels.map((l) => (
          <button key={l} onClick={() => setLv(l)} className={`px-3 py-1.5 rounded-full border ${lv === l ? "bg-indigo-600 text-white" : "bg-white text-slate-500"}`}>
            {l === "همه" ? "همهٔ سطح‌ها" : l}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-4">
        {list.map((t) => <TenseCard key={t.id} t={t} i={TENSES12.indexOf(t) + 1} books={books} />)}
      </div>
      {list.length === 0 && <p className="text-center text-slate-400 font-bold mt-8">زمانی با این فیلترها پیدا نشد 🔍</p>}

      <div className="mt-6 rounded-3xl bg-amber-50 border border-amber-200 p-5 text-[13px] leading-7">
        👩‍🏫 <b>ترتیب یادگیری پیشنهادی:</b> ۱) حال ساده و استمراری ۲) گذشته ساده و آینده ۳) حال کامل ۴) گذشته استمراری ۵) گذشته کامل ۶) آینده استمراری و کامل. هر زمان را با ۳ جملهٔ مربوط به <b>خودت</b> تمرین کن تا فراموش نشود.
      </div>

      <div className="mt-8 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/tutor" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">🦉 آزمون زمان‌ها از معلم</Link>
        <Link href="/grammar" className="px-6 py-3 rounded-2xl bg-white border font-black">🧠 فهرست کامل گرامر</Link>
        <Link href="/irregular" className="px-6 py-3 rounded-2xl bg-white border font-black">📕 افعال بی‌قاعده</Link>
      </div>
    </div>
  );
}
