"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { speak } from "@/lib/client";
import { PHRASAL_VERBS, PHRASAL_LEVELS, PHRASAL_BASES } from "@/lib/phrasal-verbs";
import { IDIOMS } from "@/lib/idioms";
import { faNum } from "@/lib/stats";

export default function PhrasalVerbsPage() {
  const [q, setQ] = useState("");
  const [level, setLevel] = useState<string>("همه");
  const [base, setBase] = useState<string>("همه");
  const [practice, setPractice] = useState(false);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return PHRASAL_VERBS.filter((p) =>
      (level === "همه" || p.level === level) &&
      (base === "همه" || p.base === base) &&
      (!s || p.en.includes(s) || p.fa.includes(q.trim()) || p.meaning.includes(q.trim())),
    );
  }, [q, level, base]);

  const idiomsPhrasal = IDIOMS.filter((i) => i.kind === "فعل عبارتی").length;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🧩 {faNum(PHRASAL_VERBS.length)} فعل عبارتی پرکاربرد</h1>
      <p className="text-center text-slate-500 text-sm mt-1">
        فعل + حرف اضافه = معنای تازه! معنی، توضیح، مثال و تلفظ — {faNum(idiomsPhrasal)} فعل عبارتی دیگر هم در صفحهٔ اصطلاح‌ها هست.
      </p>

      <div className="mt-5 max-w-xl mx-auto">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="جست‌وجو... مثل get over یا «بهبود»" className="w-full px-5 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow text-sm" />
      </div>

      <div className="mt-3 flex gap-2 justify-center flex-wrap text-sm font-black">
        {PHRASAL_LEVELS.map((l) => (
          <button key={l} onClick={() => setLevel(l)} className={`px-4 py-2 rounded-full border ${level === l ? "btn-magic text-white" : "bg-white"}`}>
            {l === "همه" ? `همه (${faNum(PHRASAL_VERBS.length)})` : `${l} (${faNum(PHRASAL_VERBS.filter((p) => p.level === l).length)})`}
          </button>
        ))}
        <button onClick={() => { setPractice((p) => !p); setRevealed({}); }} className={`px-4 py-2 rounded-full border ${practice ? "bg-amber-500 text-white border-amber-500" : "bg-white"}`}>
          {practice ? "🙈 حالت تمرین روشن" : "🎯 حالت تمرین"}
        </button>
      </div>

      <div className="mt-3 flex gap-1.5 overflow-x-auto scrollbar-cute pb-2 text-xs font-black">
        <button onClick={() => setBase("همه")} className={`whitespace-nowrap px-3 py-1.5 rounded-full border ${base === "همه" ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-slate-500"}`}>همهٔ فعل‌ها</button>
        {PHRASAL_BASES.map((b) => (
          <button key={b} onClick={() => setBase(b)} className={`whitespace-nowrap font-en px-3 py-1.5 rounded-full border ${base === b ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-slate-500"}`} dir="ltr">{b}</button>
        ))}
      </div>

      {practice && <p className="mt-2 text-center text-[12px] font-bold text-amber-700 bg-amber-50 border border-amber-200 rounded-2xl py-2 px-3">حالت تمرین: اول خودت معنی را حدس بزن، بعد روی کارت بزن تا جواب را ببینی!</p>}

      <div className="mt-5 grid sm:grid-cols-2 gap-3">
        {list.map((p) => {
          const open = !practice || !!revealed[p.en];
          return (
            <div key={p.en}
              onClick={() => practice && setRevealed((r) => ({ ...r, [p.en]: !r[p.en] }))}
              className={`bg-white rounded-3xl p-4 border shadow card-hover ${practice && !open ? "cursor-pointer hover:border-amber-300" : ""}`}>
              <div className="flex items-start gap-2">
                <span className="text-3xl">{p.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-en font-black text-lg text-indigo-700" dir="ltr" style={{ textAlign: "left" }}>{p.en}</span>
                    <span className="text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{p.level}</span>
                  </div>
                  {open ? (
                    <>
                      <div className="font-black text-sm mt-0.5">{p.fa}</div>
                      <div className="text-[12px] text-slate-500 leading-6">{p.meaning}</div>
                    </>
                  ) : (
                    <div className="font-black text-sm mt-0.5 text-amber-600">🤔 یعنی چه؟ (برای دیدن جواب بزن)</div>
                  )}
                </div>
                <button onClick={(e) => { e.stopPropagation(); speak(p.en); }} className="w-9 h-9 rounded-xl bg-blue-50 shrink-0">🔊</button>
              </div>
              {open && (
                <div className="mt-2 bg-slate-50 rounded-2xl p-2.5">
                  <div className="font-en font-bold text-[13px] text-slate-700" dir="ltr" style={{ textAlign: "left" }}>{p.exEn}</div>
                  <div className="text-[12px] text-slate-500 mt-0.5">{p.exFa}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {list.length === 0 && <p className="text-center text-slate-400 font-bold mt-8">فعلی با این فیلترها پیدا نشد 🔍</p>}

      <div className="mt-6 rounded-3xl bg-indigo-50 border border-indigo-100 p-5 text-[13px] leading-7">
        👩‍🏫 <b>روش یادگیری فعل عبارتی:</b> فعل را با مثالش حفظ کن، نه تکی. هر روز ۳ فعل انتخاب کن و با هر کدام یک جملهٔ مربوط به <b>خودت</b> بساز؛ مثلاً «I get up at 7.» بعد در مکالمه دنبال فرصت استفاده از همان‌ها بگرد.
      </div>

      <div className="mt-8 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/idioms" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">🧩 اصطلاح‌ها ({faNum(IDIOMS.length)})</Link>
        <Link href="/confusing-words" className="px-6 py-3 rounded-2xl bg-white border font-black">🔀 کلمات گیج‌کننده</Link>
        <Link href="/tutor" className="px-6 py-3 rounded-2xl bg-white border font-black">🦉 تمرین با معلم</Link>
      </div>
    </div>
  );
}
