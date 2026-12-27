"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { speak } from "@/lib/client";
import {
  COLLOCATIONS, COLLOCATION_GROUPS, COLLOCATION_LEVELS,
  searchCollocations, type Collocation,
} from "@/lib/collocations";
import { faNum } from "@/lib/stats";

function ColCard({ c, practice, open, onToggle }: { c: Collocation; practice: boolean; open: boolean; onToggle: () => void }) {
  const show = !practice || open;
  return (
    <div
      onClick={() => practice && onToggle()}
      className={`bg-white rounded-3xl p-4 border shadow-sm card-hover ${practice && !show ? "cursor-pointer hover:border-amber-300" : ""}`}
    >
      <div className="flex items-center gap-2">
        <span className="font-en font-black text-slate-800 text-[15px]" dir="ltr" style={{ textAlign: "left" }}>{c.en}</span>
        <button
          onClick={(e) => { e.stopPropagation(); speak(c.en); }}
          className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-700 shrink-0 text-sm"
          aria-label="پخش تلفظ"
        >🔊</button>
        <span className="mr-auto text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{c.level}</span>
      </div>
      {show ? (
        <div className="mt-1 font-black text-sm">{c.fa}</div>
      ) : (
        <div className="mt-1 text-[11px] text-amber-700 font-black">🤔 معنی‌اش چیست؟ روی کارت بزن.</div>
      )}
      <div className="mt-2 bg-slate-50 rounded-xl p-2">
        <div className="font-en text-[12px] font-bold text-slate-700" dir="ltr" style={{ textAlign: "left" }}>{c.exEn}</div>
        {show && <div className="text-[11px] text-slate-500 mt-0.5">{c.exFa}</div>}
      </div>
      {show && c.note && (
        <div className="mt-2 text-[11px] bg-amber-50 border border-amber-200 rounded-xl p-2 leading-5">💡 {c.note}</div>
      )}
    </div>
  );
}

export default function CollocationsPage() {
  const [q, setQ] = useState("");
  const [verb, setVerb] = useState("همه");
  const [level, setLevel] = useState("همه");
  const [practice, setPractice] = useState(false);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const list = useMemo(
    () => searchCollocations(q).filter((c) => (verb === "همه" || c.verb === verb) && (level === "همه" || c.level === level)),
    [q, verb, level],
  );

  const groups = useMemo(() => {
    const byVerb = new Map<string, Collocation[]>();
    for (const c of list) {
      const arr = byVerb.get(c.verb) ?? [];
      arr.push(c);
      byVerb.set(c.verb, arr);
    }
    return COLLOCATION_GROUPS
      .map((g) => ({ g, items: byVerb.get(g.verb) ?? [] }))
      .filter((x) => x.items.length > 0);
  }, [list]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🧱 {faNum(COLLOCATIONS.length)} هم‌نشینی پرکاربرد انگلیسی</h1>
      <p className="text-center text-slate-500 text-sm mt-1">
        کلمه‌ها را تنها حفظ نکن؛ ترکیبشان را یاد بگیر: make a mistake، take a photo، pay attention — با معنی، مثال و نکتهٔ حفظی
      </p>

      <div className="mt-5 max-w-xl mx-auto">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="جست‌وجو... مثل mistake یا «تصمیم»"
          className="w-full px-5 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow text-sm"
        />
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1 text-sm font-black scrollbar-cute">
        <button onClick={() => setVerb("همه")} className={`px-4 py-2 rounded-full border whitespace-nowrap ${verb === "همه" ? "btn-magic text-white" : "bg-white"}`}>
          همه ({faNum(COLLOCATIONS.length)})
        </button>
        {COLLOCATION_GROUPS.map((g) => (
          <button key={g.verb} onClick={() => setVerb(g.verb)} className={`px-4 py-2 rounded-full border whitespace-nowrap font-en ${verb === g.verb ? "btn-magic text-white" : "bg-white"}`}>
            {g.emoji} {g.verb} ({faNum(COLLOCATIONS.filter((c) => c.verb === g.verb).length)})
          </button>
        ))}
      </div>

      <div className="mt-2 flex gap-2 justify-center flex-wrap text-sm font-black">
        {COLLOCATION_LEVELS.map((l) => (
          <button key={l} onClick={() => setLevel(l)} className={`px-4 py-1.5 rounded-full border ${level === l ? "bg-indigo-600 text-white border-indigo-600" : "bg-white"}`}>
            {l === "همه" ? "همهٔ سطح‌ها" : l}
          </button>
        ))}
        <button
          onClick={() => { setPractice((p) => !p); setRevealed({}); }}
          className={`px-4 py-1.5 rounded-full border ${practice ? "bg-amber-500 text-white border-amber-500" : "bg-white"}`}
        >
          {practice ? "🙈 حالت تمرین روشن" : "🎯 حالت تمرین"}
        </button>
      </div>

      <div className="mt-6 space-y-8">
        {groups.map(({ g, items }) => (
          <section key={g.verb}>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-2xl">{g.emoji}</span>
              <h2 className="font-en font-black text-xl" dir="ltr">{g.verb}</h2>
              <span className="text-sm font-bold text-slate-500">— {g.fa}</span>
              <span className="text-[11px] font-black bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full">{faNum(items.length)} ترکیب</span>
            </div>
            <p className="text-[12px] text-slate-500 mt-1 mb-3">💡 {g.tip}</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {items.map((c) => (
                <ColCard
                  key={c.id}
                  c={c}
                  practice={practice}
                  open={!!revealed[c.id]}
                  onToggle={() => setRevealed((r) => ({ ...r, [c.id]: !r[c.id] }))}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
      {list.length === 0 && <p className="text-center text-slate-400 font-bold mt-8">ترکیبی پیدا نشد 🔍</p>}

      <div className="mt-8 rounded-3xl bg-amber-50 border border-amber-200 p-5 text-[13px] leading-7">
        👩‍🏫 <b>چرا هم‌نشینی مهم است؟</b> فارسی‌زبان‌ها اغلب کلمه‌ها را درست می‌دانند اما ترکیبشان را اشتباه می‌سازند: «do a mistake» یا «make homework».
        راز طبیعی حرف زدن، حفظ کردن کلمه‌ها به‌صورت بسته‌های آماده است؛ هر بسته را با یک مثال شخصی تمرین کن.
      </div>

      <div className="mt-8 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/prepositions" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">📍 حرف اضافه‌ها</Link>
        <Link href="/verb-patterns" className="px-6 py-3 rounded-2xl bg-white border font-black">🧩 الگوی فعل</Link>
        <Link href="/tutor" className="px-6 py-3 rounded-2xl bg-white border font-black">🦉 آزمون هم‌نشینی از معلم</Link>
      </div>
    </div>
  );
}
