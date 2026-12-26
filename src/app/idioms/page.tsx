"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { IDIOMS, IDIOM_LEVELS, IDIOM_KINDS, idiomOfDay } from "@/lib/idioms";
import { speak } from "@/lib/client";

const LEVEL_STYLE: Record<string, string> = {
  "پایه": "bg-emerald-50 text-emerald-700",
  "متوسط": "bg-amber-50 text-amber-700",
  "پیشرفته": "bg-rose-50 text-rose-700",
};

export default function IdiomsPage() {
  const [level, setLevel] = useState<string>("همه");
  const [kind, setKind] = useState<string>("همه");
  const [q, setQ] = useState("");
  const today = useMemo(() => idiomOfDay(), []);
  const needle = q.trim().toLowerCase();

  const list = useMemo(
    () => IDIOMS.filter((x) =>
      (level === "همه" || x.level === level) &&
      (kind === "همه" || x.kind === kind) &&
      (!needle || (x.en + " " + x.fa + " " + x.literal).toLowerCase().includes(needle))
    ),
    [level, kind, needle],
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🧩 اصطلاح‌ها و فعل‌های عبارتی</h1>
      <p className="text-center text-slate-500 text-sm mt-1">
        {IDIOMS.length} اصطلاح پرکاربرد با معنی فارسی، ترجمه کلمه‌به‌کلمه و مثال — با فیلتر سطح و جست‌وجو
      </p>

      <div className="mt-5 max-w-3xl mx-auto rounded-3xl btn-magic text-white p-5 flex gap-3 items-center">
        <span className="text-4xl">{today.emoji}</span>
        <div className="flex-1">
          <div className="text-xs font-black opacity-80">🌟 اصطلاح امروز • {today.kind} • {today.level}</div>
          <div className="font-en font-black text-lg" dir="ltr" style={{ textAlign: "left" }}>{today.en}</div>
          <div className="font-black">{today.fa}</div>
          <div className="text-[12px] opacity-90 leading-6 mt-0.5">«{today.exEn}» — {today.exFa}</div>
        </div>
        <button onClick={() => speak(today.exEn)} className="text-2xl shrink-0" aria-label="پخش تلفظ">🔊</button>
      </div>

      <div className="mt-5 max-w-2xl mx-auto">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="جست‌وجو... مثل cake، موفق، راز"
          className="w-full px-5 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow text-sm"
        />
      </div>

      <div className="mt-4 flex flex-col gap-2 items-center">
        <div className="flex gap-2 justify-center flex-wrap text-sm font-black">
          {IDIOM_KINDS.map((k) => (
            <button key={k} onClick={() => setKind(k)} className={`px-4 py-2 rounded-full border ${kind === k ? "btn-magic text-white" : "bg-white"}`}>{k}</button>
          ))}
        </div>
        <div className="flex gap-2 justify-center flex-wrap text-sm font-black">
          {IDIOM_LEVELS.map((l) => (
            <button key={l} onClick={() => setLevel(l)} className={`px-4 py-2 rounded-full border ${level === l ? "bg-indigo-600 text-white" : "bg-white"}`}>{l}</button>
          ))}
        </div>
      </div>

      <div className="mt-3 text-center text-xs font-black text-slate-400">{list.length} مورد پیدا شد</div>

      <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {list.map((x) => (
          <div key={x.kind + x.en} className="bg-white rounded-3xl p-5 border shadow card-hover flex flex-col">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-3xl">{x.emoji}</span>
              <span className="text-[10px] font-black bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full">{x.kind}</span>
              <span className={`text-[10px] font-black px-2.5 py-1 rounded-full ${LEVEL_STYLE[x.level] ?? "bg-slate-100"}`}>{x.level}</span>
            </div>
            <div className="mt-2 flex items-start gap-2">
              <div className="flex-1">
                <div className="font-en font-black text-indigo-700 text-lg" dir="ltr" style={{ textAlign: "left" }}>{x.en}</div>
                <div className="font-black">{x.fa}</div>
              </div>
              <button onClick={() => speak(x.en)} className="text-xl shrink-0" aria-label="پخش اصطلاح">🔊</button>
            </div>
            <div className="text-[11px] text-slate-400 mt-1">کلمه‌به‌کلمه: {x.literal}</div>
            <div className="mt-2 rounded-2xl bg-slate-50 border p-3 text-[12px] leading-6">
              <div className="font-en text-slate-700" dir="ltr" style={{ textAlign: "left" }}>{x.exEn}</div>
              <div className="text-slate-500">{x.exFa}</div>
            </div>
          </div>
        ))}
      </div>
      {list.length === 0 && <p className="text-center text-slate-400 font-bold mt-8">اصطلاحی پیدا نشد 🔍</p>}

      <div className="mt-8 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/review" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">📝 آزمون جامع</Link>
        <Link href="/phrases" className="px-6 py-3 rounded-2xl bg-white border font-black">🗣️ جمله‌های کاربردی</Link>
        <Link href="/tutor" className="px-6 py-3 rounded-2xl bg-white border font-black">از معلم بپرس 🦉</Link>
      </div>
    </div>
  );
}
