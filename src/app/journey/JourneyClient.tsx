"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { JOURNEY_STAGES, THIRTY_DAYS } from "@/lib/journey";
import type { SeedBook } from "@/lib/family-types";
import { SpeakButtons } from "@/components/speak";
import { getDone } from "@/lib/client";
const WEEKS = ["هفتهٔ ۱ — اولین کلمه‌ها", "هفتهٔ ۲ — دنیای اطراف", "هفتهٔ ۳ — جمله‌سازی", "هفتهٔ ۴ — اولین مکالمه"];

export default function JourneyClient({ books }: { books: SeedBook[] }) {
  const [stageId, setStageId] = useState(JOURNEY_STAGES[0].id);
  const [doneDays, setDoneDays] = useState<number[]>([]);
  const [doneUnits, setDoneUnits] = useState<Record<string, { score: number; total: number }>>({});
  // خواندن پیشرفت از حافظهٔ مرورگر بعد از mount تا متن سرور و کلاینت یکی بماند (بدون خطای hydration).
  useEffect(() => {
    try {
      const raw = localStorage.getItem("lf_30day");
      if (raw) { const arr = JSON.parse(raw); if (Array.isArray(arr)) setDoneDays(arr); }
    } catch {}
    try { setDoneUnits(getDone()); } catch {}
  }, []);

  const toggleDay = (day: number) => {
    setDoneDays((prev) => {
      const next = prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day];
      try { localStorage.setItem("lf_30day", JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const stage = useMemo(() => JOURNEY_STAGES.find((s) => s.id === stageId) ?? JOURNEY_STAGES[0], [stageId]);

  const stageProgress = (levels: number[]) => {
    if (!levels.length) return null;
    let total = 0, done = 0;
    for (const b of books) {
      if (!levels.includes(b.level)) continue;
      for (const u of b.units) {
        total += 1;
        if (doneUnits[String(b.level * 100 + u.position)]) done += 1;
      }
    }
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  };

  const daysPct = Math.round((doneDays.length / THIRTY_DAYS.length) * 100);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🧭 مسیر کامل صفر تا صد انگلیسی</h1>
      <p className="text-center text-slate-500 text-sm mt-1">از اولین کلمه (A1) تا تسلط (C2) — شش ایستگاه روشن، با هدف، گرامر، جملهٔ نمونه و برنامهٔ روزانه</p>

      {/* Stage tabs */}
      <div className="mt-6 grid grid-cols-3 sm:grid-cols-6 gap-2">
        {JOURNEY_STAGES.map((s) => {
          const pr = stageProgress(s.levels);
          const active = s.id === stage.id;
          return (
            <button key={s.id} onClick={() => setStageId(s.id)}
              className={`rounded-2xl border-2 p-3 text-center transition ${active ? "text-white shadow-lg" : "bg-white hover:bg-slate-50"}`}
              style={active ? { background: s.color, borderColor: s.color } : { borderColor: "#e2e8f0" }}>
              <div className="text-3xl">{s.emoji}</div>
              <div className="font-en font-black text-lg" dir="ltr">{s.cefr}</div>
              <div className={`text-[10px] font-black ${active ? "opacity-90" : "text-slate-500"}`}>{s.titleFa}</div>
              {pr && <div className={`mt-1 text-[10px] font-black ${active ? "opacity-90" : "text-emerald-600"}`}>{pr.done}/{pr.total} درس</div>}
            </button>
          );
        })}
      </div>

      {/* Stage detail */}
      <div className="mt-5 bg-white rounded-3xl border shadow p-5">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-4xl">{stage.emoji}</span>
          <div>
            <div className="font-black text-xl">{stage.cefr} — {stage.titleFa}</div>
            <div className="text-[12px] text-slate-500 font-bold">⏳ {stage.hours} • 🔤 {stage.words} • 📚 {stage.books}</div>
          </div>
          <span className="mr-auto text-[11px] font-black px-3 py-1 rounded-full text-white" style={{ background: stage.color }}>ایستگاه {JOURNEY_STAGES.findIndex((s) => s.id === stage.id) + 1} از {JOURNEY_STAGES.length}</span>
        </div>
        <p className="text-[13px] text-slate-600 leading-7 mt-3">{stage.summary}</p>

        {(() => {
          const pr = stageProgress(stage.levels);
          if (!pr) return null;
          return (
            <div className="mt-3">
              <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden"><div className="h-full transition-all" style={{ width: `${pr.pct}%`, background: stage.color }} /></div>
              <div className="text-[11px] font-black text-slate-500 mt-1">پیشرفت تو در این ایستگاه: {pr.done} از {pr.total} درس ({pr.pct}٪)</div>
            </div>
          );
        })()}

        <div className="mt-4 grid md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-4">
            <div className="font-black text-sm">✅ در پایان این سطح چه می‌توانی بکنی؟</div>
            <ul className="mt-2 space-y-1.5 text-[13px] text-slate-700 leading-6">
              {stage.canDo.map((c, i) => <li key={i}>• {c}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-4">
            <div className="font-black text-sm">🧠 گرامرهای کلیدی</div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {stage.grammar.map((g, i) => <span key={i} className="text-[11px] font-black bg-white border border-indigo-100 px-2.5 py-1 rounded-full">{g}</span>)}
            </div>
            <div className="font-black text-sm mt-3">💬 جمله‌های نمونه (بلند بگو!)</div>
            <div className="mt-1.5 space-y-1.5">
              {stage.sample.map((s, i) => (
                <div key={i} className="bg-white border rounded-xl px-3 py-2 text-[12px]">
                                  <span className="font-en font-bold block" dir="ltr" style={{ textAlign: "left" }}>{s.en}</span>
                                  <div className="flex items-center justify-between mt-1 gap-2">
                                    <span className="text-slate-500">{s.fa}</span>
                                    <SpeakButtons text={s.en} />
                                  </div>
                                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 grid md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-amber-50 border border-amber-100 p-4">
            <div className="font-black text-sm">📅 برنامهٔ مطالعهٔ این سطح</div>
            <ul className="mt-2 space-y-1.5 text-[13px] text-slate-700 leading-6">
              {stage.plan.map((p, i) => <li key={i}>• {p}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl bg-fuchsia-50 border border-fuchsia-100 p-4 flex flex-col">
            <div className="font-black text-sm">🏁 معیار عبور به سطح بعد</div>
            <p className="text-[13px] text-slate-700 leading-7 mt-1.5">{stage.checkpoint}</p>
            <Link href={stage.link} className="mt-auto inline-block text-center px-4 py-2.5 rounded-2xl btn-magic text-white font-black text-sm">{stage.linkLabel}</Link>
          </div>
        </div>
      </div>

      {/* 30-day plan */}
      <div className="mt-8">
        <h2 className="font-black text-xl text-center">📅 چالش ۳۰ روزهٔ شروع (روزی ۱۵ دقیقه)</h2>
        <p className="text-center text-slate-500 text-xs mt-1">هر روز را که انجام دادی لمس کن تا تیک بخورد — پیشرفتت ذخیره می‌شود ({doneDays.length} از {THIRTY_DAYS.length} روز)</p>
        <div className="mt-3 max-w-xl mx-auto h-3 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-l from-emerald-400 to-teal-500 transition-all" style={{ width: `${daysPct}%` }} />
        </div>
        <div className="mt-4 space-y-4">
          {[1, 2, 3, 4].map((w) => (
            <div key={w}>
              <div className="font-black text-sm text-slate-600 mb-2">{WEEKS[w - 1]}</div>
              <div className="grid sm:grid-cols-2 gap-2">
                {THIRTY_DAYS.filter((d) => d.week === w).map((d) => {
                  const ok = doneDays.includes(d.day);
                  return (
                    <button key={d.day} onClick={() => toggleDay(d.day)}
                      className={`text-right rounded-2xl border-2 p-3 flex gap-3 items-start transition ${ok ? "bg-emerald-50 border-emerald-300" : "bg-white border-slate-100 hover:border-indigo-200"}`}>
                      <span className={`w-8 h-8 rounded-xl grid place-items-center text-xs font-black shrink-0 ${ok ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-500"}`}>{ok ? "✓" : d.day}</span>
                      <span>
                        <span className="block font-black text-[13px]">روز {d.day}: {d.title}</span>
                        <span className="block text-[12px] text-slate-500 leading-6">{d.task}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/beginner" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">🚀 راهنمای صفر تا صد</Link>
        <Link href="/tenses" className="px-6 py-3 rounded-2xl bg-white border font-black">🕰️ ۱۲ زمان انگلیسی</Link>
        <Link href="/phrasal-verbs" className="px-6 py-3 rounded-2xl bg-white border font-black">🧩 فعل‌های عبارتی</Link>
        <Link href="/tips" className="px-6 py-3 rounded-2xl bg-white border font-black">💡 نکته‌های طلایی</Link>
        <Link href="/placement" className="px-6 py-3 rounded-2xl bg-white border font-black">🎯 تعیین سطح</Link>
        <Link href="/tutor" className="px-6 py-3 rounded-2xl bg-white border font-black">از معلم بپرس 🦉</Link>
      </div>
    </div>
  );
}
