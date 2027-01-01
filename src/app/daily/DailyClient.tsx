"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import type { SeedBook } from "@/lib/family-types";
import { ALL_PACK_WORDS } from "@/lib/word-packs";
import { ALL_TIPS } from "@/lib/study-tips-all";
import { IDIOMS } from "@/lib/idioms";
import { ESSENTIAL_PHRASES } from "@/lib/essential-phrases";
import { MORE_PHRASES } from "@/lib/essential-phrases-more";
import { MORE2_PHRASES } from "@/lib/essential-phrases-more2";
import { dailyDone, markDailyDone, seededPick } from "@/lib/advanced";
import { adaptiveQuestionCount, difficultyLabel, getAdaptiveLevel, recordAdaptiveScore, type Difficulty } from "@/lib/adaptive";
import { addXP, getProfile } from "@/lib/client";
import { readStored, useClientValue, useStoredValue, writeStored } from "@/lib/browser";
import { SpeakButtons } from "@/components/speak";
import { ShareButton } from "@/components/extras";

const TASKS_KEY = "lf_daily_tasks";
const BONUS_KEY = "lf_daily_bonus";
const DAILY_TOTAL_KEY = "lf_daily_total";

const TASKS = [
  { id: "word", label: "واژهٔ امروز را بخوان و تلفظش را گوش بده", emoji: "📖" },
  { id: "phrase", label: "جملهٔ کاربردی امروز را تمرین کن", emoji: "💬" },
  { id: "idiom", label: "اصطلاح امروز را یاد بگیر", emoji: "🧩" },
  { id: "tip", label: "نکتهٔ امروز را بخوان", emoji: "💡" },
  { id: "dictation", label: "یک دور تمرین دیکته", emoji: "🎧" },
  { id: "translate", label: "یک دور تمرین ترجمه", emoji: "🔁" },
  { id: "quiz", label: "چالش امروز (بر اساس سطح تو)", emoji: "🎯" },
] as const;

type TaskId = (typeof TASKS)[number]["id"];

type WordItem = {
  en: string; fa: string; ph: string; emoji: string; exEn: string; exFa: string; src: string;
};
type QuizItem = {
  qEn: string; qFa: string; options: string[]; answer: number; explainFa: string; bookFa: string; level: number;
};

function TaskButton({ done, onClick, label }: { done: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={done}
      className={`px-4 py-2 rounded-xl text-xs font-black border transition ${done ? "bg-emerald-50 border-emerald-300 text-emerald-700" : "bg-white border-slate-200 text-slate-600 hover:border-indigo-300"}`}
    >
      {done ? "✅ انجام شد" : `⬜ ${label}`}
    </button>
  );
}

function CardHead({ icon, title, meta }: { icon: string; title: string; meta?: string }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-[11px] font-black text-indigo-600">{icon} {title}</span>
      {meta && <span className="text-[10px] font-bold text-slate-400 truncate">{meta}</span>}
    </div>
  );
}

export default function DailyClient({ books }: { books: SeedBook[] }) {
  const today = useClientValue(() => new Date().toISOString().slice(0, 10), "");
  const faDate = useClientValue(
    () => new Date().toLocaleDateString("fa-IR", { weekday: "long", year: "numeric", month: "long", day: "numeric" }),
    ""
  );
  const profileJson = useClientValue(() => JSON.stringify(getProfile()), "");
  const tasksRaw = useStoredValue(TASKS_KEY);
  const scoreRaw = useStoredValue("lf_daily_score");
  const dailyTotalRaw = useStoredValue(DAILY_TOTAL_KEY);
  const clientDone = useClientValue(() => (dailyDone() ? "1" : ""), "");
  const adaptive = useClientValue<Difficulty>(() => getAdaptiveLevel(), "normal");
  const quizCount = adaptiveQuestionCount(5, adaptive);
  const [, setTick] = useState(0);

  const wordPool = useMemo<WordItem[]>(() => {
    const out: WordItem[] = [];
    books.forEach((b) => b.units.forEach((u) => u.vocab.forEach((v) => out.push({
      en: v.en, fa: v.fa, ph: v.ph, emoji: v.emoji, exEn: v.exEn, exFa: v.exFa,
      src: `${b.titleFa} • درس ${u.position}`,
    }))));
    ALL_PACK_WORDS.forEach((w) => out.push({
      en: w.en, fa: w.fa, ph: w.ph, emoji: w.emoji, exEn: w.exEn, exFa: w.exFa,
      src: `واژه‌نامه • ${w.packFa}`,
    }));
    return out;
  }, [books]);

  const quizPool = useMemo<QuizItem[]>(() => {
    const out: QuizItem[] = [];
    books.forEach((b) => b.units.forEach((u) => u.questions.forEach((q) => out.push({ ...q, bookFa: b.titleFa, level: b.level }))));
    return out;
  }, [books]);

  const adaptiveQuizPool = useMemo(() => {
    const focused = adaptive === "easy"
      ? quizPool.filter((q) => q.level <= 2)
      : adaptive === "hard"
        ? quizPool.filter((q) => q.level >= 4)
        : quizPool;
    return focused.length >= quizCount ? focused : quizPool;
  }, [quizPool, adaptive, quizCount]);

  const phrasePool = useMemo(() => [...ESSENTIAL_PHRASES, ...MORE_PHRASES, ...MORE2_PHRASES], []);

  const picks = useMemo(() => {
    if (!today) return null;
    const word = seededPick(wordPool, 1, `${today}-word`)[0];
    const phrase = seededPick(phrasePool, 1, `${today}-phrase`)[0];
    const idiom = seededPick(IDIOMS, 1, `${today}-idiom`)[0];
    const tip = seededPick(ALL_TIPS, 1, `${today}-tip`)[0];
    const quiz = seededPick(adaptiveQuizPool, quizCount, `${today}-${adaptive}`);
    return { word, phrase, idiom, tip, quiz };
  }, [today, wordPool, phrasePool, adaptiveQuizPool, quizCount, adaptive]);

  const profile = useMemo(() => {
    try {
      return JSON.parse(profileJson) as { name?: string; xp?: number; streak?: number };
    } catch {
      return null;
    }
  }, [profileJson]);

  const doneTasks = useMemo<TaskId[]>(() => {
    if (!tasksRaw || !today) return [];
    try {
      const parsed = JSON.parse(tasksRaw) as { date?: string; done?: string[] };
      if (parsed.date !== today || !Array.isArray(parsed.done)) return [];
      return parsed.done.filter((id): id is TaskId => TASKS.some((t) => t.id === id));
    } catch {
      return [];
    }
  }, [tasksRaw, today]);

  const has = (id: TaskId) => doneTasks.includes(id);

  const toggleTask = (id: TaskId) => {
    if (!today) return;
    const already = doneTasks.includes(id);
    const next = already ? doneTasks.filter((x) => x !== id) : [...doneTasks, id];
    writeStored(TASKS_KEY, JSON.stringify({ date: today, done: next }));
    if (!already) {
      addXP(5, "daily-hub");
      if (next.length === TASKS.length && readStored(BONUS_KEY) !== today) {
        writeStored(BONUS_KEY, today);
        addXP(30, "daily-hub");
      }
    }
    setTick((t) => t + 1);
  };

  // --- چالش ۵ سوالی (همان چالش صفحهٔ بازی‌ها؛ برای همین با lf_daily_done هم‌گام است) ---
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [qScore, setQScore] = useState(0);
  const [qFin, setQFin] = useState<boolean | null>(null);
  const [finishedTotal, setFinishedTotal] = useState<number | null>(null);
  const fin = qFin ?? clientDone === "1";
  const quiz = picks?.quiz ?? [];
  const q = quiz[qi];
  const shownTotal = finishedTotal
    ?? (Number(dailyTotalRaw) > 0 ? Number(dailyTotalRaw) : clientDone === "1" ? 5 : quiz.length || quizCount);

  const answer = (n: number) => {
    if (picked !== null || fin || !q) return;
    setPicked(n);
    if (n === q.answer) {
      setQScore((s) => s + 1);
      addXP(10, "daily");
    }
    setTick((t) => t + 1);
  };

  const nextQuestion = () => {
    if (!quiz.length) return;
    if (qi + 1 >= quiz.length) {
      const total = quiz.length;
      writeStored("lf_daily_score", String(qScore));
      writeStored(DAILY_TOTAL_KEY, String(total));
      recordAdaptiveScore(qScore, total);
      markDailyDone();
      addXP(50, "daily");
      setFinishedTotal(total);
      setQFin(true);
      if (!doneTasks.includes("quiz")) toggleTask("quiz");
      setTick((t) => t + 1);
      return;
    }
    setQi(qi + 1);
    setPicked(null);
  };

  if (!picks) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center text-slate-400 font-black">
        در حال آماده‌سازی مأموریت امروز… 🦊
      </div>
    );
  }

  const doneCount = doneTasks.length;
  const allDone = doneCount === TASKS.length;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="text-center">
        <h1 className="text-3xl font-black">🗓️ مأموریت روزانه</h1>
        <p className="text-slate-500 text-sm mt-1">
          {faDate || "امروز"} — هر روز فقط ۱۵ دقیقه: یک واژه، یک جمله، یک اصطلاح، یک نکته و یک چالش کوچک 🦊
        </p>
      </div>

      {/* خلاصهٔ امروز */}
      <div className="mt-5 rounded-3xl glass-strong p-5">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2 text-sm font-black flex-wrap">
            <span className="px-3 py-1.5 rounded-xl bg-amber-100 text-amber-800">🔥 استریک: {(profile?.streak ?? 0).toLocaleString("fa-IR")} روز</span>
            <span className="px-3 py-1.5 rounded-xl bg-indigo-100 text-indigo-800">⭐ {(profile?.xp ?? 0).toLocaleString("fa-IR")} XP</span>
            <span data-testid="adaptive-level" className="px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-black">
              🎚️ سطح چالش: {difficultyLabel(adaptive)} • {quizCount.toLocaleString("fa-IR")} سوال
            </span>
          </div>
          <div className="text-sm font-black text-slate-600">
            {doneCount.toLocaleString("fa-IR")} از {TASKS.length.toLocaleString("fa-IR")} کار انجام شد
          </div>
        </div>
        <div className="mt-3 h-3 bg-white/70 rounded-full overflow-hidden border border-indigo-100">
          <div
            className="h-full bg-gradient-to-l from-amber-400 via-fuchsia-500 to-indigo-500 transition-all"
            style={{ width: `${(doneCount / TASKS.length) * 100}%` }}
          />
        </div>
        {allDone && (
          <div className="mt-3 rounded-2xl bg-emerald-50 border border-emerald-200 p-3 text-center text-sm font-black text-emerald-800 anim-pop">
            🎉 همهٔ کارهای امروز تمام شد! +۳۰ XP جایزه گرفتی — فردا یک مأموریت تازه منتظرت است.
          </div>
        )}
      </div>

      {/* واژه / جمله / اصطلاح / نکته */}
      <div className="mt-5 grid md:grid-cols-2 gap-4">
        {/* واژهٔ امروز */}
        <div className="bg-white rounded-3xl border shadow p-5 flex flex-col gap-3">
          <CardHead icon="📖" title="واژهٔ امروز" meta={picks.word.src} />
          <div className="flex items-center gap-4">
            <span className="text-5xl">{picks.word.emoji}</span>
            <div className="min-w-0">
              <div className="font-en font-black text-2xl text-indigo-700" dir="ltr">{picks.word.en}</div>
              <div className="font-en text-[11px] text-slate-400" dir="ltr">{picks.word.ph}</div>
              <div className="font-black">{picks.word.fa}</div>
            </div>
            <div className="ms-auto">
              <SpeakButtons text={picks.word.en} variant="icon" />
            </div>
          </div>
          <div className="text-[12px] text-slate-500 leading-6 bg-slate-50 rounded-2xl p-3">
            <span className="font-en font-bold" dir="ltr">{picks.word.exEn}</span>
            <br />
            {picks.word.exFa}
          </div>
          <div className="flex justify-end">
            <TaskButton done={has("word")} onClick={() => toggleTask("word")} label="یاد گرفتم" />
          </div>
        </div>

        {/* جملهٔ کاربردی امروز */}
        <div className="bg-white rounded-3xl border shadow p-5 flex flex-col gap-3">
          <CardHead icon="💬" title="جملهٔ کاربردی امروز" meta={picks.phrase.cat} />
          <div className="flex items-start gap-3">
            <span className="text-5xl">{picks.phrase.emoji}</span>
            <div className="min-w-0">
              <div className="font-en font-black text-xl text-teal-700" dir="ltr">{picks.phrase.en}</div>
              <div className="font-black mt-1">{picks.phrase.fa}</div>
            </div>
            <div className="ms-auto">
              <SpeakButtons text={picks.phrase.en} variant="icon" />
            </div>
          </div>
          <div className="text-[12px] text-slate-500 leading-6 bg-teal-50 rounded-2xl p-3">
            🗣️ این جمله را با صدای بلند سه بار بگو و برای یکی از اعضای خانواده تعریف کن.
          </div>
          <div className="flex justify-end">
            <TaskButton done={has("phrase")} onClick={() => toggleTask("phrase")} label="تمرین کردم" />
          </div>
        </div>

        {/* اصطلاح امروز */}
        <div className="bg-white rounded-3xl border shadow p-5 flex flex-col gap-3">
          <CardHead icon="🧩" title="اصطلاح امروز" meta={`${picks.idiom.level} • ${picks.idiom.kind}`} />
          <div className="flex items-start gap-3">
            <span className="text-5xl">{picks.idiom.emoji}</span>
            <div className="min-w-0">
              <div className="font-en font-black text-xl text-fuchsia-700" dir="ltr">{picks.idiom.en}</div>
              <div className="font-black mt-1">{picks.idiom.fa}</div>
              <div className="text-[11px] text-slate-400 font-bold">ترجمهٔ کلمه‌به‌کلمه: {picks.idiom.literal}</div>
            </div>
            <div className="ms-auto">
              <SpeakButtons text={picks.idiom.en} variant="icon" />
            </div>
          </div>
          <div className="text-[12px] text-slate-500 leading-6 bg-fuchsia-50 rounded-2xl p-3">
            <span className="font-en font-bold" dir="ltr">{picks.idiom.exEn}</span>
            <br />
            {picks.idiom.exFa}
          </div>
          <div className="flex justify-end">
            <TaskButton done={has("idiom")} onClick={() => toggleTask("idiom")} label="یاد گرفتم" />
          </div>
        </div>

        {/* نکتهٔ امروز */}
        <div className="bg-white rounded-3xl border shadow p-5 flex flex-col gap-3">
          <CardHead icon="💡" title="نکتهٔ امروز" meta={picks.tip.cat} />
          <div className="flex items-start gap-3">
            <span className="text-5xl">{picks.tip.e}</span>
            <div className="min-w-0">
              <div className="font-black text-lg">{picks.tip.t}</div>
              <div className="text-[13px] text-slate-500 leading-7 mt-1">{picks.tip.d}</div>
            </div>
          </div>
          <div className="flex justify-end mt-auto">
            <TaskButton done={has("tip")} onClick={() => toggleTask("tip")} label="خواندم" />
          </div>
        </div>
      </div>

      {/* چالش ۵ سوالی */}
      <div className="mt-5">
        {fin ? (
          <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-8 text-center">
            <div className="text-5xl">🏅</div>
            <div className="font-black text-xl mt-2">چالش امروز تمام شد!</div>
            <p className="text-sm text-slate-500 mt-1">
              نمره‌ات: {(scoreRaw ?? String(qScore)).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)])} از {shownTotal.toLocaleString("fa-IR")} • فردا یک چالش تازه می‌آید 🔥
            </p>
            <div className="mt-4 flex justify-center gap-3 flex-wrap">
              <ShareButton text={`📅 چالش روزانه لینگو فمیلی: ${scoreRaw ?? qScore} از ${shownTotal} 🏅 رکورد من را بزن!`} />
              <Link href="/games" className="px-5 py-2.5 rounded-2xl bg-white border font-black text-sm">🎮 بازی‌های بیشتر</Link>
            </div>
          </div>
        ) : q ? (
          <div className="bg-white rounded-3xl border shadow p-6">
            <div className="flex items-center justify-between text-xs font-black text-slate-400">
              <span>🎯 چالش روزانه • سوال {(qi + 1).toLocaleString("fa-IR")} از {quiz.length.toLocaleString("fa-IR")}</span>
              <span>⭐ {qScore.toLocaleString("fa-IR")}</span>
            </div>
            <div className="mt-2 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-l from-amber-400 to-orange-500 transition-all" style={{ width: `${((qi + (picked !== null ? 1 : 0)) / quiz.length) * 100}%` }} />
            </div>
            <div className="mt-3 text-[11px] font-black bg-amber-50 text-amber-800 inline-block px-3 py-1 rounded-full">{q.bookFa}</div>
            <div className="mt-2 font-black">{q.qFa}</div>
            <div className="font-en font-bold" dir="ltr" style={{ textAlign: "left" }}>{q.qEn}</div>
            <div className="mt-3 grid gap-2">
              {q.options.map((op, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => answer(idx)}
                  className={`px-4 py-3 rounded-2xl border-2 text-sm font-bold text-right ${picked !== null && idx === q.answer ? "border-emerald-400 bg-emerald-50" : picked === idx ? "border-rose-400 bg-rose-50" : "border-slate-100 bg-slate-50/50"}`}
                >
                  {op}
                </button>
              ))}
            </div>
            {picked !== null && (
              <div className="mt-2 text-[13px] bg-amber-50 border rounded-2xl p-3">💡 {q.explainFa}</div>
            )}
            <button
              type="button"
              disabled={picked === null}
              onClick={nextQuestion}
              className="mt-4 w-full py-3 rounded-2xl btn-magic text-white font-black disabled:opacity-40"
            >
              {qi + 1 >= quiz.length ? "🏁 پایان + ۵۰ XP جایزه" : "بعدی ←"}
            </button>
          </div>
        ) : null}
      </div>

      {/* تمرین‌های امروز */}
      <div className="mt-5 grid sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-3xl border shadow p-5 flex flex-col gap-2">
          <CardHead icon="🎧" title="تمرین دیکته" />
          <p className="text-[13px] text-slate-500 leading-6">جمله را گوش کن و تایپ کن؛ تصحیح کلمه‌به‌کلمه.</p>
          <div className="mt-auto flex items-center justify-between gap-2">
            <Link href="/dictation" className="px-4 py-2 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-black">شروع ←</Link>
            <TaskButton done={has("dictation")} onClick={() => toggleTask("dictation")} label="انجام شد" />
          </div>
        </div>
        <div className="bg-white rounded-3xl border shadow p-5 flex flex-col gap-2">
          <CardHead icon="🔁" title="تمرین ترجمه" />
          <p className="text-[13px] text-slate-500 leading-6">جملهٔ فارسی را به انگلیسی بنویس و بازخورد بگیر.</p>
          <div className="mt-auto flex items-center justify-between gap-2">
            <Link href="/translate" className="px-4 py-2 rounded-xl bg-teal-50 text-teal-700 text-xs font-black">شروع ←</Link>
            <TaskButton done={has("translate")} onClick={() => toggleTask("translate")} label="انجام شد" />
          </div>
        </div>
        <div className="bg-white rounded-3xl border shadow p-5 flex flex-col gap-2">
          <CardHead icon="🖨️" title="کاربرگ چاپی" />
          <p className="text-[13px] text-slate-500 leading-6">از درس امروز یک کاربرگ A4 با پاسخ‌نامه چاپ کن.</p>
          <div className="mt-auto flex items-center justify-between gap-2">
            <Link href="/worksheets" className="px-4 py-2 rounded-xl bg-amber-50 text-amber-700 text-xs font-black">ساختن ←</Link>
            <span className="text-[10px] font-bold text-slate-400">تمرین بی‌صفحه</span>
          </div>
        </div>
      </div>

      <p className="text-center text-[11px] text-slate-400 mt-6">
        {today ? `تاریخ مأموریت: ${today}` : ""} • کارهای امروز در همین مرورگر ذخیره می‌شوند و فردا خودشان نو می‌شوند.
      </p>
    </div>
  );
}
