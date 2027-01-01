"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { SeedBook } from "@/lib/family-types";
import { dailyDone } from "@/lib/advanced";
import { STATS, faNum } from "@/lib/stats";
import { PAGES_EXPORT } from "@/lib/asset";

import { SpeakButtons } from "@/components/speak";
import { getDone, getProfile } from "@/lib/client";
type Stage = {
  e: string; t: string; d: string; link: string; linkT: string;
  check: (s: Stat) => { have: number; need: number; label: string };
};
type Stat = { done: number; streak: number; medals: number; placed: boolean; daily: boolean; starterDone: boolean; coreKnown: number };

const STAGES: Stage[] = [
  { e: "🌱", t: "۱. شروع و الفبا", d: "با فونیکس صداها را بشناس و اولین درس را تمام کن. فقط شروع کن!", link: "/phonics", linkT: "شروع فونیکس 🔤",
    check: (s) => ({ have: Math.min(s.done, 1), need: 1, label: "۱ درس تمام‌شده" }) },
  { e: "💎", t: "۲. واژه‌های طلایی", d: "۶۱۲ واژهٔ پرکاربرد در ۶ باند؛ روزی ۱۰ واژه، تیک «بلدم» و مرور با فلش‌کارت.", link: "/core-words", linkT: "واژه‌های طلایی 💎",
    check: (s) => ({ have: Math.min(s.coreKnown, 100), need: 100, label: "واژهٔ بلد" }) },
  { e: "🎯", t: "۳. تعیین سطح", d: "بفهم دقیقاً کجایی و از کدام کتاب شروع کنی. فقط ۳ دقیقه!", link: "/placement", linkT: "تعیین سطح 🎯",
    check: (s) => ({ have: s.placed ? 1 : 0, need: 1, label: "آزمون تعیین سطح" }) },
  { e: "📚", t: "۴. تمام کردن استارتر", d: "۱۵ درس اول = پایه کامل: سلام، خانواده، اعداد، رنگ‌ها و حیوانات.", link: "/books/starter", linkT: "کتاب استارتر 📚",
    check: (s) => ({ have: s.starterDone ? 15 : Math.min(s.done, 15), need: 15, label: "درس استارتر" }) },
  { e: "🔥", t: "۵. عادت روزانه", d: "۷ روز پیاپی + چالش روزانه. استمرار مهم‌تر از سرعت است!", link: "/games", linkT: "چالش امروز 📅",
    check: (s) => ({ have: (s.streak >= 7 ? 1 : 0) + (s.daily ? 1 : 0), need: 2, label: "استریک ۷ روزه + چالش" }) },
  { e: "🗣️", t: "۶. مکالمه و داستان", d: "با معلم هوشمند حرف بزن، داستان‌ها را شدویینگ کن و ۱۵ درس تمام کن.", link: "/tutor", linkT: "معلم هوشمند 🦉",
    check: (s) => ({ have: Math.min(s.done, 15), need: 15, label: "درس تمام‌شده" }) },
  { e: "🏆", t: "۷. نیم‌راه قهرمانی", d: "۳۰ درس + ۵ مدال. تو دیگر زبان‌آموز جدی هستی!", link: "/progress", linkT: "داشبورد 📊",
    check: (s) => ({ have: Math.min(s.done, 30) + Math.min(s.medals, 5) >= 35 ? 35 : Math.min(s.done, 30) + Math.min(s.medals, 5), need: 35, label: "درس + مدال" }) },
  { e: "👑", t: "۸. مکالمه روان (B1)", d: "۶۰ درس، سطح ۴ و ۵، مکالمه آزاد. هدف نهایی: حرف زدن بدون ترس!", link: "/books/level-5", linkT: "سطح ۵ 👑",
    check: (s) => ({ have: Math.min(s.done, 60), need: 60, label: "درس تمام‌شده" }) },
];

export default function RoadmapClient({ books }: { books: SeedBook[] }) {
  const [stat, setStat] = useState<Stat>({ done: 0, streak: 0, medals: 0, placed: false, daily: false, starterDone: false, coreKnown: 0 });

  // پیشرفت محلی را بعد از mount بخوان تا HTML سرور با کلاینت یکی بماند (بدون خطای hydration).
  useEffect(() => {
    try {
      const done = getDone();
      const doneIds = Object.keys(done);
      const p = getProfile();
      const firstBook = books[0];
      const starterIds = firstBook ? firstBook.units.map((u) => firstBook.level * 100 + u.position) : [];
      const raw = localStorage.getItem("lf_core_known");
      const arr = raw ? JSON.parse(raw) : [];
      setStat({
        done: doneIds.length, streak: p.streak || 0, medals: 0, placed: false,
        daily: dailyDone(), starterDone: starterIds.length > 0 && starterIds.every((id) => done[String(id)]),
        coreKnown: Array.isArray(arr) ? arr.length : 0,
      });
    } catch {}
  }, [books]);

  useEffect(() => {
    if (!PAGES_EXPORT) fetch("/api/achievements").then((r) => r.json()).then((d) => {
      setStat((s) => ({
        ...s,
        medals: Array.isArray(d?.medals) ? d.medals.filter((m: { earned: boolean }) => m.earned).length : 0,
        placed: !!d?.placed,
      }));
    }).catch(() => {});
  }, []);

  const firstWords = useMemo(() => {
    const out: { en: string; fa: string; emoji: string }[] = [];
    for (const b of books) { for (const u of b.units) { for (const v of u.vocab) { if (out.length >= 100) break; out.push({ en: v.en, fa: v.fa, emoji: v.emoji }); } if (out.length >= 100) break; } if (out.length >= 100) break; }
    return out;
  }, [books]);

  const doneStages = STAGES.filter((s) => { const c = s.check(stat); return c.have >= c.need; }).length;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🗺️ نقشه راه صفر تا صد انگلیسی</h1>
      <p className="text-center text-slate-500 text-sm mt-1">از الفبا تا مکالمه روان در ۸ مرحله • پیشرفتت خودکار تیک می‌خورد ✅</p>

      <div className="mt-4 rounded-3xl bg-gradient-to-l from-emerald-500 to-teal-600 text-white p-5 flex gap-4 items-center card-hover">
        <span className="text-4xl">🚀</span>
        <div className="flex-1">
          <div className="font-black text-lg">تازه شروع کرده‌ای؟</div>
          <div className="text-[13px] opacity-90 leading-6 mt-0.5">راهنمای صفر تا صد: ۷ قدم ساده، برنامه ۱۵ دقیقه‌ای، ۲۰ کلمه اول، ۱۲ جمله اول، تلفظ پایه و ۵ اشتباه رایج مبتدی.</div>
        </div>
        <Link href="/beginner" className="px-5 py-2.5 rounded-2xl bg-white text-teal-700 font-black text-sm whitespace-nowrap">شروع از صفر 🚀</Link>
      </div>
      <div className="mt-4 rounded-3xl bg-gradient-to-l from-indigo-500 to-violet-600 text-white p-5 flex gap-4 items-center card-hover">
        <span className="text-4xl">🧭</span>
        <div className="flex-1">
          <div className="font-black text-lg">مسیر کامل A1 تا C2</div>
          <div className="text-[13px] opacity-90 leading-6 mt-0.5">شش ایستگاه از اولین کلمه تا تسلط: هدف‌ها، گرامر کلیدی، جمله‌های نمونه، ساعت مطالعه و برنامهٔ ۳۰ روزهٔ شروع.</div>
        </div>
        <Link href="/journey" className="px-5 py-2.5 rounded-2xl bg-white text-indigo-700 font-black text-sm whitespace-nowrap">دیدن مسیر 🧭</Link>
      </div>
      <div className="mt-4 h-3 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-l from-emerald-400 to-teal-500 transition-all" style={{ width: `${(doneStages / STAGES.length) * 100}%` }} /></div>
      <div className="text-center text-xs font-black text-slate-500 mt-1">{doneStages} از {STAGES.length} مرحله کامل شده 🎉</div>

      <div className="mt-6 space-y-3">
        {STAGES.map((s, i) => {
          const c = s.check(stat);
          const ok = c.have >= c.need;
          const pct = Math.min(100, Math.round((c.have / c.need) * 100));
          return (
            <div key={i} className={`rounded-3xl p-5 border shadow flex gap-4 items-start ${ok ? "bg-emerald-50 border-emerald-300" : "bg-white"}`}>
              <div className="text-4xl">{ok ? "✅" : s.e}</div>
              <div className="flex-1">
                <div className="font-black">{s.t}</div>
                <div className="text-[13px] text-slate-500 leading-6 mt-0.5">{s.d}</div>
                <div className="mt-2 h-2 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-l from-indigo-500 to-fuchsia-400" style={{ width: `${pct}%` }} /></div>
                <div className="mt-1.5 flex items-center justify-between flex-wrap gap-2">
                  <span className="text-[11px] font-black text-slate-400">{c.have} از {c.need} • {c.label}</span>
                  <Link href={s.link} className="text-[12px] font-black text-indigo-600">{ok ? "مرور ↺" : s.linkT}</Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <h2 className="mt-10 font-black text-xl text-center">📚 کتابخانه یادگیری</h2>
      <p className="text-center text-slate-500 text-xs mt-1">جعبه‌ابزار صفر تا صد — هر کدام یک دنیاست!</p>
      <div className="mt-4 grid grid-cols-2 md:grid-cols-5 gap-2">
        {[["/journey", "🧭", "مسیر A1 تا C2"], ["/core-words", "💎", `${faNum(STATS.coreWords)} واژهٔ طلایی`], ["/reading", "📖", `${faNum(STATS.readingPassages)} متن خواندنی`], ["/linking-words", "🔗", `${faNum(STATS.linkingWords)} کلمهٔ ربط`], ["/collocations", "🧱", `${faNum(STATS.collocations)} هم‌نشینی`], ["/prepositions", "📍", `${faNum(STATS.prepositions)} حرف اضافه`], ["/minimal-pairs", "🎧", `${faNum(STATS.minimalPairs)} جفت تلفظی`], ["/gap-fill", "🕳️", "تمرین جای خالی"], ["/transform", "🔄", `${faNum(STATS.transformItems)} تبدیل جمله`], ["/dictation", "🎧", `${faNum(STATS.dictationSentences)} جملهٔ دیکته`], ["/translate", "🔁", `${faNum(STATS.translateSentences)} جملهٔ ترجمه`], ["/study-planner", "🧭", "برنامه‌ساز هفتگی"], ["/tips", "💡", `${faNum(STATS.tips)} نکتهٔ طلایی`], ["/pronunciation", "🔊", "تلفظ کامل"], ["/phrases", "🗣️", `${faNum(STATS.phrases)} جمله کاربردی`], ["/grammar", "🧠", `گرامر ${faNum(STATS.lessons)} درس`], ["/phrasal-verbs", "🧩", `${faNum(STATS.phrasalVerbs)} فعل عبارتی`], ["/confusing-words", "🔀", `${faNum(STATS.confusingPairs)} جفت کلمهٔ گیج‌کننده`], ["/mistakes", "🚫", `${faNum(STATS.mistakes)} اشتباه رایج`], ["/parents", "👪", "راهنمای والدین"], ["/numbers", "🔢", "اعداد و رنگ‌ها"], ["/stories", "📚", `${faNum(STATS.stories)} داستان`], ["/tenses", "🕰️", `${faNum(STATS.tenses)} زمان انگلیسی`], ["/dialogues", "💬", "۸ مکالمه کوتاه"], ["/irregular", "📕", `${faNum(STATS.irregular)} فعل بی‌قاعده`], ["/wh-questions", "❓", "۸ کلمه پرسشی"], ["/adjectives", "🌈", "۳۰ صفت"], ["/idioms", "🧩", `${faNum(STATS.idioms)} اصطلاح`], ["/review", "📝", "آزمون جامع"], ["/vocabulary", "🗂️", `${faNum(STATS.packWords)} واژهٔ موضوعی`], ["/situations", "🗣️", `${faNum(STATS.situationLines)} جملهٔ موقعیتی`], ["/writing", "✍️", `${faNum(STATS.writing)} تمرین نوشتن`], ["/listening", "🎧", "تمرین شنیداری"], ["/small-talk", "💬", `${faNum(STATS.smallTalk)} گفت‌وگوی روزمره`], ["/functions", "🎭", `${faNum(STATS.functions)} جملهٔ مؤدبانه`], ["/stress", "🎵", `${faNum(STATS.stressRules)} قاعدهٔ تکیه`], ["/methods", "🧠", `${faNum(STATS.methods)} روش یادگیری`], ["/course", "🗺️", `${faNum(STATS.courseSteps)} گام دوره`], ["/coloring", "🎨", `${faNum(STATS.coloringScenes)} صحنهٔ رنگ‌آمیزی`], ["/video-lessons", "🎬", `${faNum(STATS.videoLessons)} ویدیوی آموزشی`]].map(([href, e, t]) => (
          <Link key={href} href={href} className="bg-white rounded-2xl border p-3 text-center card-hover">
            <div className="text-3xl">{e}</div><div className="text-xs font-black mt-1">{t}</div>
          </Link>
        ))}
      </div>

      <h2 className="mt-10 font-black text-xl text-center">🔤 ۱۰۰ واژهٔ اول از {faNum(STATS.coreWords)} واژهٔ طلایی</h2>
      <p className="text-center text-slate-500 text-xs mt-1">پرکاربردترین واژه‌ها به ترتیب کتاب — روی بلندگو بزن و تکرار کن 🗣️</p>
      <div className="text-center mt-2"><Link href="/core-words" className="inline-block px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-black">دیدن همهٔ {faNum(STATS.coreWords)} واژه 💎</Link></div>
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
        {firstWords.map((w, i) => (
          <div key={i} className="bg-white rounded-2xl border p-3 text-center card-hover">
            <div className="text-[10px] font-black text-slate-300 font-en">{i + 1}</div>
            <div className="text-2xl">{w.emoji}</div>
            <div className="font-en font-black text-indigo-700" dir="ltr">{w.en}</div>
            <div className="text-xs font-black">{w.fa}</div>
            <SpeakButtons text={w.en} className="mt-1" />
          </div>
        ))}
      </div>
    </div>
  );
}
