"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { SITUATIONS, SITUATION_LEVELS, situationOfDay } from "@/lib/situations";
import { speak } from "@/lib/client";

const LEVEL_STYLE: Record<string, string> = {
  "پایه": "bg-emerald-50 text-emerald-700",
  "متوسط": "bg-amber-50 text-amber-700",
  "پیشرفته": "bg-rose-50 text-rose-700",
};

export default function SituationsPage() {
  const [q, setQ] = useState("");
  const [level, setLevel] = useState<string>("همه");
  const today = useMemo(() => situationOfDay(), []);
  const needle = q.trim().toLowerCase();
  const total = useMemo(() => SITUATIONS.reduce((n, s) => n + s.lines.length, 0), []);

  const list = useMemo(
    () => SITUATIONS.filter((s) =>
      (level === "همه" || s.level === level) &&
      (!needle || s.titleFa.includes(q.trim()) || s.tags.some((t) => t.includes(q.trim())) ||
        s.lines.some((l) => l.en.toLowerCase().includes(needle) || l.fa.includes(q.trim())))
    ),
    [level, needle, q],
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🗣️ جمله‌های موقعیتی</h1>
      <p className="text-center text-slate-500 text-sm mt-1">
        {total} جملهٔ واقعی در {SITUATIONS.length} موقعیت روزمره — رستوران، فرودگاه، دکتر، خرید و بیشتر، همراه با تلفظ
      </p>

      <div className="mt-5 max-w-3xl mx-auto rounded-3xl btn-magic text-white p-5 flex gap-3 items-center">
        <span className="text-4xl">{today.emoji}</span>
        <div className="flex-1">
          <div className="text-xs font-black opacity-80">📍 موقعیت امروز • {today.level}</div>
          <div className="font-black text-lg">{today.titleFa}</div>
          <div className="font-en text-[12px] opacity-90 leading-6" dir="ltr" style={{ textAlign: "left" }}>{today.lines[0].en}</div>
        </div>
        <button onClick={() => speak(today.lines[0].en)} className="text-2xl shrink-0" aria-label="پخش تلفظ">🔊</button>
      </div>

      <div className="mt-5 max-w-2xl mx-auto">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="جست‌وجو... مثل رستوران، فرودگاه، چمدان"
          className="w-full px-5 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow text-sm"
        />
      </div>

      <div className="mt-4 flex gap-2 justify-center flex-wrap text-sm font-black">
        {SITUATION_LEVELS.map((l) => (
          <button key={l} onClick={() => setLevel(l)} className={`px-4 py-2 rounded-full border ${level === l ? "bg-indigo-600 text-white" : "bg-white"}`}>{l}</button>
        ))}
      </div>

      <div className="mt-3 text-center text-xs font-black text-slate-400">{list.length} موقعیت پیدا شد</div>

      <div className="mt-5 grid md:grid-cols-2 gap-4">
        {list.map((s) => (
          <section key={s.id} id={s.id} className="bg-white rounded-3xl p-5 border shadow card-hover scroll-mt-24">
            <div className="flex items-center gap-2">
              <span className="text-3xl">{s.emoji}</span>
              <div className="flex-1">
                <h2 className="font-black text-lg">{s.titleFa}</h2>
                <div className="flex gap-1.5 flex-wrap mt-1">
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${LEVEL_STYLE[s.level] ?? "bg-slate-100"}`}>{s.level}</span>
                  {s.tags.slice(0, 3).map((t) => (
                    <span key={t} className="text-[10px] font-black bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">#{t}</span>
                  ))}
                </div>
              </div>
            </div>
            <ul className="mt-3 space-y-2">
              {s.lines.map((l) => (
                <li key={l.en} className="rounded-2xl bg-slate-50 border p-3">
                  <div className="flex items-start gap-2">
                    <div className="flex-1">
                      <div className="font-en text-slate-800 text-[13px] font-bold" dir="ltr" style={{ textAlign: "left" }}>{l.en}</div>
                      <div className="text-slate-600 text-[12px] mt-0.5">{l.fa}</div>
                      {l.note && <div className="text-[10px] text-indigo-500 mt-1">💡 {l.note}</div>}
                    </div>
                    <button onClick={() => speak(l.en)} className="text-base shrink-0" aria-label="پخش جمله">🔊</button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-3 text-center">
              <button
                onClick={() => speak(s.lines.map((l) => l.en).join(" "))}
                className="px-4 py-2 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-black"
              >
                پخش کل موقعیت 🎧
              </button>
            </div>
          </section>
        ))}
      </div>
      {list.length === 0 && <p className="text-center text-slate-400 font-bold mt-8">موقعیتی پیدا نشد 🔍</p>}

      <div className="mt-8 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/phrases" className="px-6 py-3 rounded-2xl bg-white border font-black">🗣️ جمله‌های کاربردی</Link>
        <Link href="/dialogues" className="px-6 py-3 rounded-2xl bg-white border font-black">💬 مکالمه‌های کوتاه</Link>
        <Link href="/writing" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">✍️ تمرین نوشتن</Link>
        <Link href="/tutor" className="px-6 py-3 rounded-2xl bg-white border font-black">از معلم بپرس 🦉</Link>
      </div>
    </div>
  );
}
