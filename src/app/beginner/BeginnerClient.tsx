"use client";
import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { STATS, faNum } from "@/lib/stats";
import type { SeedBook } from "@/lib/family-types";
import { ESSENTIAL_PHRASES } from "@/lib/essential-phrases";
import { SpeakButtons } from "@/components/speak";
import { getDone, getProfile, setStageProgress, getBeginnerSteps, addXP } from "@/lib/client";
import { COURSE_STAGES } from "@/lib/course";
import { COMMON_PITFALLS, SUCCESS_TIPS } from "@/lib/learn-zero";
import { DAILY_PLAN } from "@/lib/learning-guide";
function buildFirstWords(books: SeedBook[]) {
  const out: { en: string; fa: string; emoji: string }[] = [];
  for (const b of books) {
    for (const u of b.units) {
      for (const v of u.vocab) {
        if (out.length >= 20) break;
        if (!out.some((x) => x.en === v.en)) out.push({ en: v.en, fa: v.fa, emoji: v.emoji });
      }
      if (out.length >= 20) break;
    }
    if (out.length >= 20) break;
  }
  return out;
}

const FIRST_PHRASES = ESSENTIAL_PHRASES.slice(0, 12);

const STEPS = [
  { e: "🔤", t: "۱. صداها (فونیکس)", d: "قبل از کلمات، صدای حروف را بشناس. صداها را بلند بگو و تکرار کن. آهنگ الفبا را هر روز یک بار بخوان.", link: "/phonics", linkT: "فونیکس 🔤" },
  { e: "🔢", t: "۲. اعداد ۱-۱۰ و رنگ‌ها", d: "اعداد و ۵ رنگ اصلی را انگلیسی بگو. روی وسایل خانه برچسب بزن: red, blue, green.", link: "/numbers", linkT: "اعداد و رنگ‌ها 🔢" },
  { e: "👋", t: "۳. سلام و معرفی خود", d: "Hello, Hi, Goodbye, My name is… را یاد بگیر و هر روز استفاده کن. معرفی خود، اولین مکالمه واقعی است.", link: "/phrases", linkT: "جمله‌های کاربردی 🗣️" },
  { e: "🃏", t: "۴. روزی ۵ فلش‌کارت", d: "با روش لایتنر: کارت‌های سررسیده را روزی ۱۰ دقیقه مرور کن. کم ولی هر روز.", link: "/flashcards", linkT: "فلش‌کارت 🃏" },
  { e: "📖", t: "۵. هر روز یک داستان کوتاه", d: "یک داستان ۴-۵ جمله‌ای بخوان و گوش بده. شدویینگ: همزمان تکرار کن.", link: "/stories", linkT: "داستان‌ها 📚" },
  { e: "🎧", t: "۶. روزی ۵ دقیقه گوش دادن", d: "یک فایل ساده گوش بده. لازم نیست همه را بفهمی؛ اول معنی کلی را بگیر.", link: "/listening", linkT: "تمرین شنیداری 🎧" },
  { e: "📝", t: "۷. هفته‌ای یک آزمون کوتاه", d: "هر جمعه ۵ سوال از هفته. نمره را ثبت کن و با هفته قبل مقایسه کن.", link: "/review", linkT: "آزمون جامع 📝" },
  { e: "📖", t: "۸. خواندن و حرف زدن", d: "از متن‌های کوتاه سطح A1 شروع کن: ترجمه، سه سوال درک مطلب و بلندخوانی. بعد همان جمله‌ها را با معلم هوشمند تمرین کن.", link: "/reading", linkT: "متن‌های خواندنی 📖" },
];

const MISTAKES = [
  { wrong: "I am agree.", right: "I agree.", why: "agree خودش فعل است؛ am نمی‌خواهد." },
  { wrong: "She don't like apples.", right: "She doesn't like apples.", why: "برای سوم شخص مفرد از doesn't استفاده کن." },
  { wrong: "I have 10 years.", right: "I am 10 years old.", why: "سن با am گفته می‌شود، نه have." },
  { wrong: "He go to school.", right: "He goes to school.", why: "سوم شخص مفرد s می‌گیرد." },
  { wrong: "I am student.", right: "I am a student.", why: "قبل از شغل/سمت، a/an بگذار." },
];

export default function BeginnerClient({ books }: { books: SeedBook[] }) {
  const FIRST_WORDS = useMemo(() => buildFirstWords(books), [books]);
  const [done, setDone] = useState(0);
  const [name, setName] = useState("");
  const [stageDone, setStageDone] = useState<Record<string, boolean>>({});
  // دادهٔ محلی فقط بعد از mount خوانده می‌شود تا رندر سرور و کلاینت یکی باشد.
  useEffect(() => {
    try { setDone(Object.keys(getDone()).length); } catch {}
    try { const p = getProfile(); if (p.name && p.name !== "زبان‌آموز") setName(p.name); } catch {}
    try { setStageDone(getBeginnerSteps()); } catch {}
  }, []);
  const [celebration, setCelebration] = useState<number | null>(null);
  const confettiPieces = useMemo(() => Array.from({ length: 32 }, (_, i) => ({
    left: `${(i * 37 + 13) % 100}%`,
    delay: `${(i % 7) * 0.12}s`,
    duration: `${2.2 + (i % 5) * 0.35}s`,
    color: ["#f59e0b", "#ef4444", "#10b981", "#6366f1", "#ec4899", "#06b6d4"][i % 6],
    size: 6 + (i % 4) * 3,
  })), []);

  const toggleStage = (n: number) => {
    const wasDone = !!stageDone[String(n)];
    const nextDone = !wasDone;
    setStageProgress(n, nextDone);
    try { setStageDone(getBeginnerSteps()); } catch {}
    if (!wasDone && nextDone) {
      window.setTimeout(() => {
        setCelebration(n);
        try { addXP(40, "beginner-stage"); } catch { /* ignore */ }
      }, 0);
    }
  };

  const progress = Math.min(100, Math.round((done / 90) * 100));

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🚀 راهنمای صفر تا صد انگلیسی</h1>
      <p className="text-center text-slate-500 text-sm mt-1">
        برای کسی که تازه شروع کرده — روزی ۱۵ دقیقه، ۸ قدم ساده، از الفبا تا مکالمه!{name ? ` سلام ${name}!` : ""}
      </p>

      <div className="mt-4 h-3 bg-slate-100 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-l from-emerald-400 to-teal-500 transition-all" style={{ width: `${progress}%` }} />
      </div>
      <div className="text-center text-xs font-black text-slate-500 mt-1">{done} از ۹۰ درس • {progress}٪</div>

      {/* 15-min plan */}
      <div className="mt-6 rounded-3xl btn-magic text-white p-5">
        <div className="font-black text-lg">📅 برنامه روزانه ۱۵ دقیقه‌ای</div>
        <ul className="mt-2 space-y-1 text-sm leading-7">
          <li>🃏 ۵ دقیقه: فلش‌کارت — اول کارت‌های سررسیده (لایتنر)</li>
          <li>📖 ۵ دقیقه: یک درس یا داستان کوتاه + تکرار بلند</li>
          <li>🎮 ۵ دقیقه: چالش روزانه یا یک بازی سرعتی</li>
        </ul>
        <div className="mt-2 text-[12px] opacity-90">🌟 کلید موفقیت: کم ولی هر روز. قطره‌قطره. 💧</div>
      </div>

      {/* 7 steps */}
      <h2 className="mt-8 font-black text-xl text-center">🪜 ۷ قدم شروع</h2>
      <div className="mt-4 space-y-3">
        {STEPS.map((s, i) => (
          <div key={i} className="bg-white rounded-3xl p-5 border shadow flex gap-4 items-start">
            <div className="text-4xl">{s.e}</div>
            <div className="flex-1">
              <div className="font-black">{s.t}</div>
              <div className="text-[13px] text-slate-500 leading-6 mt-0.5">{s.d}</div>
              <Link href={s.link} className="mt-2 inline-block text-[12px] font-black text-indigo-600">{s.linkT} ←</Link>
            </div>
          </div>
        ))}
      </div>

      {/* 12 stages with ticking */}
      {/* برنامهٔ صفر تا صد */}
      <div className="mt-6 rounded-2xl border bg-white p-4">
        <div className="font-black text-[15px] mb-2">🚀 برنامهٔ صفر تا صد</div>
        <div className="text-[12px] text-slate-600 leading-6 mb-2">📅 برنامهٔ روزانه (۲۰ دقیقه):</div>
        <ul className="text-[12px] text-slate-700 leading-6 list-disc pr-5">{DAILY_PLAN.map((x, i) => <li key={i}>{x}</li>)}</ul>
        <div className="text-[12px] text-slate-600 leading-6 mt-2 mb-1">⚠️ اشتباه‌های رایج:</div>
        <ul className="text-[12px] text-slate-700 leading-6 list-disc pr-5">{COMMON_PITFALLS.slice(0, 3).map((x, i) => <li key={i}>{x}</li>)}</ul>
        <div className="text-[12px] text-slate-600 leading-6 mt-2 mb-1">💡 نکته‌ها:</div>
        <ul className="text-[12px] text-slate-700 leading-6 list-disc pr-5">{SUCCESS_TIPS.slice(0, 3).map((x, i) => <li key={i}>{x}</li>)}</ul>
      </div>

      <h2 className="mt-8 font-black text-xl text-center">🗺️ ۱۲ مرحلهٔ مسیر (تیک بزن)</h2>
      <p className="text-center text-slate-500 text-xs mt-1">هر مرحله را که کامل کردی تیک بزن؛ «گام بعدی» معلم بر اساس همین تیک‌هاست.</p>
      <div className="mt-4 space-y-2">
        {COURSE_STAGES.map((st) => {
          const d = !!stageDone[String(st.n)];
          return (
            <div key={st.n} className={`rounded-2xl border p-3 flex items-center gap-3 ${d ? "bg-emerald-50/60 border-emerald-200" : "bg-white"}`}>
              <button onClick={() => toggleStage(st.n)} aria-label={d ? "انجام شد" : "علامت‌گذاری انجام‌شده"}
                className={`shrink-0 w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-black ${d ? "bg-emerald-500 border-emerald-500 text-white" : "border-slate-300 text-slate-300"}`}>✓</button>
              <div className="flex-1 min-w-0">
                <div className={`font-black text-[14px] ${d ? "line-through text-slate-400" : ""}`}>{faNum(st.n)}. {st.title} <span className="text-slate-400 text-[11px]">({st.cefr})</span>{d && <span className="ml-2 text-[10px] font-black bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full anim-pop">✅ کامل شد</span>}</div>
                <div className="text-[12px] text-slate-500 mt-0.5 leading-6">{st.summary}</div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-3 text-center text-xs font-black text-slate-500">
        {Object.keys(stageDone).length} از {COURSE_STAGES.length} مرحله انجام شد
      </div>

      {/* Full journey CTA */}
      <div className="mt-6 rounded-3xl bg-gradient-to-l from-indigo-500 to-violet-600 text-white p-5 flex gap-4 items-center flex-wrap">
        <span className="text-4xl">🧭</span>
        <div className="flex-1 min-w-[200px]">
          <div className="font-black text-lg">بعد از این ۷ قدم کجا بروم؟</div>
          <div className="text-[13px] opacity-90 leading-6 mt-0.5">مسیر کامل صفر تا صد: شش ایستگاه از A1 تا C2 + چالش ۳۰ روزهٔ شروع با تیک ذخیره‌شدنی.</div>
        </div>
        <Link href="/journey" className="px-5 py-2.5 rounded-2xl bg-white text-indigo-700 font-black text-sm whitespace-nowrap">دیدن مسیر کامل 🧭</Link>
      </div>

      {/* First 20 words */}
      <h2 className="mt-10 font-black text-xl text-center">💎 بخش‌های تازه — بعد از ۸ قدم این‌ها را هم ببین</h2>
      <p className="text-center text-slate-500 text-xs mt-1">همه بدون اینترنت کار می‌کنند و پیشرفتت ذخیره می‌شود.</p>
      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-2">
        {[["/core-words", "💎", `${faNum(STATS.coreWords)} واژهٔ طلایی`], ["/situations", "🗣️", `${faNum(STATS.situations)} موقعیت`], ["/linking-words", "🔗", `${faNum(STATS.linkingWords)} کلمهٔ ربط`], ["/collocations", "🧱", `${faNum(STATS.collocations)} هم‌نشینی`], ["/prepositions", "📍", `${faNum(STATS.prepositions)} حرف اضافه`], ["/writing", "✍️", `${faNum(STATS.writing)} تمرین نوشتن`], ["/minimal-pairs", "🎧", `${faNum(STATS.minimalPairs)} جفت تلفظی`], ["/tutor", "🦉", "معلم هوشمند"]].map(([href, e, t]) => (
          <Link key={href} href={href} className="bg-white rounded-2xl border p-3 text-center card-hover">
            <div className="text-3xl">{e}</div><div className="text-xs font-black mt-1">{t}</div>
          </Link>
        ))}
      </div>

      <h2 className="mt-10 font-black text-xl text-center">🔤 ۲۰ کلمه اول تو</h2>
      <p className="text-center text-slate-500 text-xs mt-1">پرکاربردترین واژه‌ها از کتاب استارتر — روی بلندگو بزن و تکرار کن 🗣️</p>
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
        {FIRST_WORDS.map((w, i) => (
          <div key={i} className="bg-white rounded-2xl border p-3 text-center card-hover">
            <div className="text-[10px] font-black text-slate-300 font-en">{i + 1}</div>
            <div className="text-2xl">{w.emoji}</div>
            <div className="font-en font-black text-indigo-700" dir="ltr">{w.en}</div>
            <div className="text-xs font-black">{w.fa}</div>
            <SpeakButtons text={w.en} className="mt-1" />
          </div>
        ))}
      </div>

      {/* First phrases */}
      <h2 className="mt-10 font-black text-xl text-center">🗣️ ۱۲ جمله اول</h2>
      <p className="text-center text-slate-500 text-xs mt-1">با هر کدام، یک مکالمه کوتاه بساز و بلند بگو!</p>
      <div className="mt-4 grid sm:grid-cols-2 gap-2">
        {FIRST_PHRASES.map((p, i) => (
          <div key={i} className="bg-white rounded-2xl border p-3 flex items-center gap-3">
            <span className="text-2xl">{p.emoji}</span>
            <div className="flex-1">
              <div className="font-en font-bold text-indigo-700" dir="ltr">{p.en}</div>
              <div className="text-xs font-black">{p.fa}</div>
            </div>
            <SpeakButtons text={p.en} />
          </div>
        ))}
      </div>

      {/* Pronunciation basics */}
      <h2 className="mt-10 font-black text-xl text-center">🔤 تلفظ پایه</h2>
      <div className="mt-4 grid sm:grid-cols-2 gap-3">
        {[
          { t: "th (this/that)", d: "نوک زبان را بین دندان‌های بالا و پایین بگذار." },
          { t: "w (water/watch)", d: "لب‌ها را گرد و جلو بیاور." },
          { t: "p/t/k", d: "هوا بیرون می‌آید؛ دست را جلوی دهان بگذار." },
          { t: "sh/ch", d: "sh مثل «ش»، ch مثل «چ»." },
        ].map((x, i) => (
          <div key={i} className="bg-white rounded-2xl border p-4">
            <div className="font-black text-indigo-700 font-en" dir="ltr">{x.t}</div>
            <div className="text-[13px] text-slate-500 mt-1">{x.d}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 text-center">
        <Link href="/pronunciation" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">🔊 تلفظ کامل</Link>
      </div>

      {/* Common beginner mistakes */}
      <h2 className="mt-10 font-black text-xl text-center">🚫 ۵ اشتباه رایج مبتدی</h2>
      <div className="mt-4 space-y-2">
        {MISTAKES.map((m, i) => (
          <div key={i} className="bg-white rounded-2xl border p-4">
            <div className="text-rose-600 font-en font-bold line-through" dir="ltr">{m.wrong}</div>
            <div className="text-emerald-700 font-en font-bold mt-1" dir="ltr">✅ {m.right}</div>
            <div className="text-[12px] text-slate-500 mt-1">{m.why}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 text-center">
        <Link href="/mistakes" className="px-6 py-3 rounded-2xl bg-white border font-black">{faNum(STATS.mistakes)} اشتباه رایج 🚫</Link>
      </div>

      {/* Links */}
      <div className="mt-10 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/course" className="px-6 py-3 rounded-2xl bg-white border font-black">🗺️ دورهٔ ۱۲۰ گامی (تیک پیشرفت)</Link>
        <Link href="/journey" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">🧭 مسیر کامل A1 تا C2</Link>
        <Link href="/roadmap" className="px-6 py-3 rounded-2xl bg-white border font-black">🗺️ نقشه راه صفر تا صد</Link>
        <Link href="/tutor" className="px-6 py-3 rounded-2xl bg-white border font-black">از معلم بپرس 🦉</Link>
        <Link href="/tips" className="px-6 py-3 rounded-2xl bg-white border font-black">💡 نکته‌های طلایی</Link>
      </div>

      {celebration !== null && (() => {
        const stage = COURSE_STAGES.find((st) => st.n === celebration);
        const nextStage = COURSE_STAGES.find((st) => st.n === celebration + 1);
        const isLast = celebration >= COURSE_STAGES.length;
        return (
          <div className="fixed inset-0 z-[80] bg-black/60 grid place-items-center p-4" onClick={() => setCelebration(null)}>
            <div className="relative overflow-hidden rounded-[2rem] bg-white max-w-md w-full text-center p-8 anim-pop shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {confettiPieces.map((p, i) => (
                  <span key={i} className="absolute top-0" style={{
                    left: p.left,
                    width: `${p.size}px`,
                    height: `${p.size * 1.6}px`,
                    background: p.color,
                    animation: `confetti ${p.duration} linear ${p.delay} 1`,
                    borderRadius: "2px",
                  }} />
                ))}
              </div>
              <div className="relative">
                <div className="text-7xl anim-wiggle">{stage?.emoji ?? "🏆"}</div>
                <div className="font-black text-2xl mt-3 text-indigo-700">مرحلهٔ {faNum(celebration)} کامل شد!</div>
                <div className="text-sm text-slate-600 mt-1 font-bold">{stage?.title} • {stage?.cefr}</div>
                <div className="mt-3 text-[13px] text-emerald-700 font-black">+۴۰ XP پاداش گرفتی ⭐</div>
                <div className="mt-4 rounded-2xl bg-indigo-50 p-3 text-[12px] font-bold text-slate-700 leading-6">
                  {isLast
                    ? "🏆 همهٔ مراحل را کامل کردی! حالا دورهٔ ۱۲۰ گامی را ادامه بده."
                    : `قدم بعدی: مرحلهٔ ${faNum(celebration + 1)} — ${nextStage?.title} (${nextStage?.cefr}). ${nextStage?.summary}`}
                </div>
                <div className="mt-5 flex gap-2 justify-center flex-wrap">
                  {!isLast && (
                    <button onClick={() => setCelebration(null)} className="px-5 py-2.5 rounded-2xl btn-magic text-white text-sm font-black">ادامه</button>
                  )}
                  {isLast && (
                    <Link href="/course" onClick={() => setCelebration(null)} className="px-5 py-2.5 rounded-2xl btn-magic text-white text-sm font-black">🗺️ دورهٔ ۱۲۰ گامی</Link>
                  )}
                  <button onClick={() => setCelebration(null)} className="px-5 py-2.5 rounded-2xl bg-slate-100 text-slate-700 text-sm font-black">بستن</button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
