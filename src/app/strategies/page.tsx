"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { TIPS_STRATEGIES, STRATEGY_TIP_CATS, TIP_LISTEN, TIP_SPEAK, TIP_EXAM, TIP_VOCAB, TIP_GRAMMAR } from "@/lib/tips-strategies";
import { faNum } from "@/lib/fa-num";

/** توضیح کوتاه هر دسته + لینک تمرین پیشنهادی. */
const META: Record<string, { emoji: string; blurb: string; href: string; cta: string; ring: string; chip: string }> = {
  [TIP_LISTEN]: {
    emoji: "🎧", blurb: "چطور گوش بدهیم تا کلمه‌ها از هم جدا شوند — از پیش‌بینی و سایه‌سازی تا دیکته.",
    href: "/listening-comprehension", cta: "تمرین درک شنیداری", ring: "ring-sky-200", chip: "bg-sky-50 text-sky-700",
  },
  [TIP_SPEAK]: {
    emoji: "🗣️", blurb: "از ترسِ غلط تا روانی — قاعدهٔ ۳۰ ثانیه، ضبط صدا و جمله‌های آمادهٔ شروع.",
    href: "/speaking", cta: "تمرین صحبت", ring: "ring-rose-200", chip: "bg-rose-50 text-rose-700",
  },
  [TIP_EXAM]: {
    emoji: "📝", blurb: "راهبرد آزمون: ترتیب پاسخ‌ها، حذف گزینهٔ غلط، مدیریت زمان و خواندن صورت سؤال.",
    href: "/mock-exam", cta: "آزمون آزمایشی CEFR", ring: "ring-indigo-200", chip: "bg-indigo-50 text-indigo-700",
  },
  [TIP_VOCAB]: {
    emoji: "🧠", blurb: "واژه‌ها را چطور بفهمیم و به خاطر بسپاریم — از لایتنر و ریشه‌شناسی تا جمله‌سازی.",
    href: "/flashcards", cta: "فلش‌کارت و لایتنر", ring: "ring-violet-200", chip: "bg-violet-50 text-violet-700",
  },
  [TIP_GRAMMAR]: {
    emoji: "🧩", blurb: "منطق گرامر به‌جای حفظ فرمول — از الگو و نقش کلمه تا یادگیری از غلط رایج.",
    href: "/grammar", cta: "مرجع گرامر", ring: "ring-emerald-200", chip: "bg-emerald-50 text-emerald-700",
  },
};

const ALL = "همه";

export default function StrategiesPage() {
  const [cat, setCat] = useState<string>(ALL);
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();

  const countOf = useMemo(() => {
    const out: Record<string, number> = {};
    for (const c of STRATEGY_TIP_CATS) out[c] = TIPS_STRATEGIES.filter((t) => t.cat === c).length;
    return out;
  }, []);

  const list = useMemo(
    () => TIPS_STRATEGIES.filter(
      (t) => (cat === ALL || t.cat === cat) && (!needle || (t.t + " " + t.d).toLowerCase().includes(needle)),
    ),
    [cat, needle],
  );

  const groups = useMemo(
    () => STRATEGY_TIP_CATS.map((c) => ({ cat: c, tips: list.filter((t) => t.cat === c) })).filter((g) => g.tips.length > 0),
    [list],
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🎯 {faNum(TIPS_STRATEGIES.length)} راهبرد یادگیری</h1>
      <p className="text-center text-slate-500 text-sm mt-1">
        پنج دستهٔ کاربردی: شنیداری، گفتاری، آزمون، واژگان و منطق گرامر — هر روز یکی را عملاً انجام بده، نه فقط بخوان!
      </p>

      <div className="mt-5 grid sm:grid-cols-5 gap-2 max-w-4xl mx-auto">
        {STRATEGY_TIP_CATS.map((c) => {
          const m = META[c];
          const active = cat === c;
          return (
            <button
              key={c}
              onClick={() => setCat(active ? ALL : c)}
              className={`rounded-2xl p-3 border text-center transition ${active ? "btn-magic text-white border-transparent shadow" : "bg-white hover:shadow"}`}
            >
              <div className="text-2xl">{m?.emoji}</div>
              <div className="text-[11px] font-black mt-1 leading-4">{c.replace(/^\S+\s/, "")}</div>
              <div className={`text-[10px] font-black mt-0.5 ${active ? "opacity-80" : "text-slate-400"}`}>{faNum(countOf[c] ?? 0)} راهبرد</div>
            </button>
          );
        })}
      </div>

      <div className="mt-5 max-w-2xl mx-auto flex gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="جست‌وجو در راهبردها... مثل سایه‌سازی، لایتنر، گزینهٔ غلط"
          className="flex-1 px-5 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow text-sm"
        />
        {(cat !== ALL || q) && (
          <button
            onClick={() => { setCat(ALL); setQ(""); }}
            className="px-4 py-3 rounded-2xl bg-white border font-black text-xs text-slate-500"
          >
            پاک کردن ✕
          </button>
        )}
      </div>

      <div className="mt-3 text-center text-xs font-black text-slate-400">
        {faNum(list.length)} راهبرد {cat !== ALL ? `در «${cat}»` : ""} {q ? `برای «${q.trim()}»` : ""}
      </div>

      {groups.map(({ cat: c, tips }) => {
        const m = META[c];
        return (
          <section key={c} id={c} className="mt-8 scroll-mt-24">
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="text-xl font-black">{c}</h2>
              <span className={`text-[10px] font-black px-2 py-1 rounded-full ${m?.chip ?? "bg-slate-100"}`}>
                {faNum(tips.length)} نکته
              </span>
              {m && (
                <Link href={m.href} className="mr-auto text-[11px] font-black px-3 py-1.5 rounded-full bg-white border hover:shadow">
                  {m.cta} →
                </Link>
              )}
            </div>
            {m && <p className="text-slate-500 text-[12px] mt-1 leading-5">{m.blurb}</p>}

            <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {tips.map((t, i) => (
                <div key={c + i} className={`bg-white rounded-2xl p-4 border shadow card-hover ring-1 ${m?.ring ?? "ring-slate-100"}`}>
                  <div className="flex items-start gap-2">
                    <span className="text-2xl leading-none">{t.e}</span>
                    <div className="font-black text-[13px] leading-5">{t.t}</div>
                  </div>
                  <p className="text-[12px] text-slate-500 leading-6 mt-2">{t.d}</p>
                </div>
              ))}
            </div>
          </section>
        );
      })}

      {list.length === 0 && (
        <p className="text-center text-slate-400 font-bold mt-10">
          راهبردی با این عبارت پیدا نشد 🔍 — عبارت دیگری امتحان کن.
        </p>
      )}

      <div className="mt-10 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/tips" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">💡 همهٔ نکته‌های طلایی</Link>
        <Link href="/tutor" className="px-6 py-3 rounded-2xl bg-white border font-black">از معلم بپرس 🦉</Link>
        <Link href="/study-planner" className="px-6 py-3 rounded-2xl bg-white border font-black">🧭 برنامه‌ساز هفتگی</Link>
        <Link href="/daily" className="px-6 py-3 rounded-2xl bg-white border font-black">🗓️ مأموریت روزانه</Link>
      </div>
    </div>
  );
}
