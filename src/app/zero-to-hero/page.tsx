"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { HERO_LESSONS, HERO_LEVELS, type HeroLesson, type HeroLevel, type HeroQuiz } from "@/lib/hero-course";
import { adaptiveLessonQuiz, quizMode, readHeroAsked, recordHeroAsked, recordQuizStat, type HeroQuizStat } from "@/lib/hero-quiz";
import { faNum } from "@/lib/fa-num";
import { addXP, speak } from "@/lib/client";
import { ERROR_LOG_KEY, readErrorLog, upsertErrors } from "@/lib/error-log";
import { addLessonWordsToReview, removeLessonWordsFromReview } from "@/lib/hero-review";
import { HERO_LISTENING, recordListeningUnderstanding } from "@/lib/hero-listening";

const KEY = "lf-hero-course-v1";
const STATS_KEY = "lf-hero-stats-v1";
const UNLOCK_KEY = "lf-hero-unlocked-v1";
type Progress = Record<string, boolean>;
type Stats = Record<string, HeroQuizStat>;

type SR = { lang: string; onresult: (e: { results: { transcript: string }[][] }) => void; onend: () => void; onerror: () => void; start: () => void };

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

const GOALS: { id: string; label: string; levels: HeroLevel[] }[] = [
  { id: "all", label: "همه (صفر تا صد)", levels: ["A1", "A2", "B1", "B2", "C1", "C2"] },
  { id: "travel", label: "سفر و مکالمهٔ روزمره", levels: ["A1", "A2", "B1"] },
  { id: "work", label: "کار و ایمیل", levels: ["A2", "B1", "B2"] },
  { id: "exam", label: "آیلتس و آزمون", levels: ["B1", "B2", "C1", "C2"] },
];

const norm = (s: string) => s.toLowerCase().replace(/[^a-z ]/g, " ").replace(/\s+/g, " ").trim();

function LessonView({ lesson, weak, done, note, stat, onDone, onQuizDone }: { lesson: HeroLesson; weak: boolean; done: boolean; note: string; stat?: HeroQuizStat; onDone: () => void; onQuizDone: (correct: number, total: number, picks: { q: string; wrong: string; right: string }[]) => void }) {
  const [round, setRound] = useState<{ qs: HeroQuiz[]; mode: ReturnType<typeof quizMode> }>(() => ({ qs: adaptiveLessonQuiz(lesson, stat, readHeroAsked()[lesson.id] ?? []), mode: quizMode(stat) }));
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [shown, setShown] = useState<Record<number, boolean>>({});
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [heard, setHeard] = useState<Record<number, string>>({});
  const [listening, setListening] = useState<number | null>(null);
  const [micError, setMicError] = useState("");
  const [listenMark, setListenMark] = useState<"yes" | "no" | null>(null);
  const [listenNote, setListenNote] = useState("");
  const [showListenFa, setShowListenFa] = useState(false);

  useEffect(() => { setAnswers({}); setShown({}); setPicked({}); setHeard({}); setMicError(""); setListenMark(null); setListenNote(""); setShowListenFa(false); }, [lesson.id]);
  useEffect(() => { recordHeroAsked(lesson, round.qs); }, [lesson, round]);

  const quizPicked = Object.keys(picked).length;
  const quizCorrect = round.qs.filter((q, i) => picked[i] === q.answer).length;

  function pick(i: number, j: number) {
    if (picked[i] !== undefined) return;
    const next = { ...picked, [i]: j };
    setPicked(next);
    if (Object.keys(next).length === round.qs.length) {
      const wrongs = round.qs
        .map((q, k) => ({ q: q.q, wrong: q.options[next[k]], right: q.options[q.answer] }))
        .filter((x) => !x.wrong.startsWith(x.right) && x.wrong !== x.right);
      const ok = round.qs.filter((q, k) => next[k] === q.answer).length;
      onQuizDone(ok, round.qs.length, wrongs);
    }
  }

  function restartQuiz() {
    setRound({ qs: adaptiveLessonQuiz(lesson, stat, readHeroAsked()[lesson.id] ?? []), mode: quizMode(stat) });
    setPicked({});
  }

  function listen(i: number, text: string) {
    const w = window as unknown as { SpeechRecognition?: new () => SR; webkitSpeechRecognition?: new () => SR };
    const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Ctor) { setMicError("مرورگر تو تشخیص گفتار را پشتیبانی نمی‌کند."); return; }
    setMicError("");
    const rec = new Ctor();
    rec.lang = "en-US";
    rec.onresult = (e) => setHeard({ ...heard, [i]: e.results[0][0].transcript });
    rec.onend = () => setListening(null);
    rec.onerror = () => { setListening(null); setMicError("صدا را نگرفتم. دوباره تلاش کن."); };
    setListening(i);
    rec.start();
  }

  function markListen(ok: boolean) {
    setListenMark(ok ? "yes" : "no");
    if (!ok) {
      recordListeningUnderstanding(lesson, false, HERO_LISTENING[lesson.id], lesson.titleFa);
      setListenNote("📓 متوجه نشدن در دفتر اشتباهات ثبت شد تا دوباره مرور کنی.");
    } else {
      setListenNote("🎉 عالی! اگر بخشی را نفهمیدی، دوباره گوش بده.");
    }
  }

  return (
    <div className="rounded-3xl border bg-white p-5 space-y-5">
      <div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[11px] font-black bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full">{lesson.level}</span>
          <h2 className="text-lg font-black">{lesson.titleFa}</h2>
          <span className="font-en text-xs text-slate-400" dir="ltr">{lesson.titleEn}</span>
        </div>
        <p className="text-sm text-slate-600 mt-2 leading-7">🎯 هدف: {lesson.goal}</p>
        {weak && (
          <p className="mt-2 text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 leading-6">
            🔁 طبق کارنامهٔ این درس هنوز ضعیف هستی. اول نکته‌ها و مثال‌ها را دوباره بخوان، بعد آزمون را تکرار کن.
          </p>
        )}
      </div>

      <section>
        <h3 className="font-black text-sm mb-2">📘 نکته‌های درس</h3>
        <ul className="space-y-1.5 text-sm leading-7 text-slate-700 list-disc pr-5">
          {lesson.points.map((p, i) => <li key={i}>{p}</li>)}
        </ul>
      </section>

      <section>
        <h3 className="font-black text-sm mb-2">💬 مثال‌ها (بلند بخوان)</h3>
        <div className="space-y-3">
          {lesson.examples.map((e, i) => {
            const h = heard[i];
            const ok = h && norm(h) === norm(e.en);
            return (
              <div key={i} className="rounded-2xl bg-slate-50 p-3">
                <p className="font-en text-sm font-bold" dir="ltr">{e.en}</p>
                <p className="text-xs text-slate-500 mt-1">{e.fa}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <button onClick={() => speak(e.en)} className="px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-700 text-xs font-black">🔊 گوش بده</button>
                  <button onClick={() => listen(i, e.en)} className="px-3 py-1.5 rounded-xl bg-indigo-100 text-indigo-700 text-xs font-black">
                    {listening === i ? "🎙️ گوش می‌دهم..." : "🎤 بگو"}
                  </button>
                  {h && (
                    <span className={`text-xs font-bold ${ok ? "text-emerald-700" : "text-amber-700"}`}>
                      {ok ? "✅ درست گفتی!" : `شنیدم: ${h}`}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        {micError && <p className="text-xs text-rose-600 mt-2">{micError}</p>}
      </section>

      <section>
        <h3 className="font-black text-sm mb-2">🎧 گوش کن (شنیداری)</h3>
        {HERO_LISTENING[lesson.id] && (
          <div className="rounded-2xl bg-indigo-50/60 border border-indigo-100 p-3">
            <p className="font-en text-sm font-bold leading-7" dir="ltr">{HERO_LISTENING[lesson.id].en}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <button onClick={() => speak(HERO_LISTENING[lesson.id].en)} className="px-3 py-1.5 rounded-xl bg-indigo-100 text-indigo-700 text-xs font-black">🔊 پخش صدا</button>
              <button onClick={() => setShowListenFa((v) => !v)} className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-black">
                {showListenFa ? "پنهان کردن ترجمه" : "ترجمه را ببین"}
              </button>
              <button onClick={() => markListen(true)} className={`px-3 py-1.5 rounded-xl text-xs font-black ${listenMark === "yes" ? "bg-emerald-600 text-white" : "bg-emerald-100 text-emerald-700"}`}>✅ متوجه شدم</button>
              <button onClick={() => markListen(false)} className={`px-3 py-1.5 rounded-xl text-xs font-black ${listenMark === "no" ? "bg-rose-600 text-white" : "bg-rose-100 text-rose-700"}`}>❌ متوجه نشدم</button>
            </div>
            {showListenFa && (
              <p className="text-xs text-slate-600 mt-2 leading-6">ترجمه: {HERO_LISTENING[lesson.id].fa}</p>
            )}
            {listenNote && <p className="mt-2 text-xs font-bold text-slate-600 leading-6">{listenNote}</p>}
          </div>
        )}
      </section>

      <section>
        <h3 className="font-black text-sm mb-2">✍️ تمرین</h3>
        <div className="space-y-3">
          {lesson.practice.map((p, i) => (
            <div key={i} className="rounded-2xl border p-3">
              <p className="text-sm leading-7">{p.prompt}</p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <input value={answers[i] ?? ""} onChange={(e) => setAnswers({ ...answers, [i]: e.target.value })}
                  className="flex-1 min-w-[180px] rounded-xl border px-3 py-2 text-sm font-en" dir="ltr" placeholder="پاسخ انگلیسی..." />
                <button onClick={() => setShown({ ...shown, [i]: true })} className="px-3 py-2 rounded-xl bg-amber-100 text-amber-800 text-xs font-black">نمایش پاسخ</button>
              </div>
              {shown[i] && (
                <p className="mt-2 text-xs text-emerald-700 leading-6">
                  ✅ پاسخ نمونه: <span className="font-en font-bold" dir="ltr">{p.answer}</span>
                  <span className="text-slate-500"> — راهنما: {p.hint}</span>
                </p>
              )}
            </div>
          ))}
          <Link href="/writing-check" className="inline-block text-xs font-black text-indigo-700">✍️ جمله‌های نوشته‌ات را اینجا تصحیح کن</Link>
        </div>
      </section>

      <section>
        <h3 className="font-black text-sm mb-2">📝 آزمون کوتاه</h3>
        {round.mode === "weak" && (
          <p className="mb-2 text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 leading-6">
            🔁 حالت مرور: طبق کارنامهٔ این درس ضعیف هستی، پس سؤال‌های ساده‌تر اول آمدند. با پاسخ‌های درست در دورهای بعد، آزمون سخت‌تر می‌شود.
          </p>
        )}
        {round.mode === "strong" && (
          <p className="mb-2 text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 leading-6">
            🔥 حالت چالش: طبق کارنامهٔ این درس قوی هستی، پس سؤال‌های سخت‌تر اول آمدند.
          </p>
        )}
        <div className="space-y-3">
          {round.qs.map((q, i) => {
            const p = picked[i];
            return (
              <div key={i} className="rounded-2xl border p-3">
                <p className="text-sm font-bold leading-7">{faNum(i + 1)}. {q.q}</p>
                <div className="mt-2 grid sm:grid-cols-2 gap-2">
                  {q.options.map((o, j) => {
                    const cls = p === undefined ? "border-slate-200 hover:bg-slate-50"
                      : j === q.answer ? "border-emerald-400 bg-emerald-50 text-emerald-800"
                        : p === j ? "border-rose-300 bg-rose-50 text-rose-700" : "border-slate-200 text-slate-400";
                    return (
                      <button key={j} disabled={p !== undefined} onClick={() => pick(i, j)}
                        className={`text-right rounded-xl border px-3 py-2 text-xs font-en ${cls}`} dir="ltr">{o}</button>
                    );
                  })}
                </div>
                {p !== undefined && <p className="mt-2 text-xs leading-6 text-slate-600">{p === q.answer ? "✅ درست!" : "❌ اشتباه."} {q.explain}</p>}
              </div>
            );
          })}
        </div>
        {quizPicked > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <p className="text-sm font-black text-indigo-700">نتیجهٔ آزمون: {faNum(quizCorrect)} از {faNum(round.qs.length)} درست</p>
            {quizPicked === round.qs.length && (
              <button onClick={restartQuiz} className="px-3 py-1.5 rounded-xl bg-indigo-100 text-indigo-700 text-xs font-black">🔄 آزمون دوباره</button>
            )}
          </div>
        )}
      </section>

      {note && <p className="text-xs font-bold text-emerald-700 bg-emerald-50 rounded-xl px-3 py-2">{note}</p>}
      <div className="flex flex-wrap items-center gap-3">
        <button onClick={onDone} className={`px-4 py-2 rounded-xl text-sm font-black ${done ? "bg-emerald-100 text-emerald-700" : "bg-indigo-600 text-white"}`}>
          {done ? "✅ این درس را کامل کردی (برای لغو کلیک کن)" : "درس را کامل کردم ✓"}
        </button>
      </div>
    </div>
  );
}

function LevelExam({ level, onPass, onClose }: { level: HeroLevel; onPass: () => void; onClose: () => void }) {
  const questions = useMemo(() => HERO_LESSONS.filter((l) => l.level === level).flatMap((l) => l.quiz).slice(0, 6), [level]);
  const [picked, setPicked] = useState<Record<number, number>>({});
  const done = Object.keys(picked).length === questions.length;
  const correct = questions.filter((q, i) => picked[i] === q.answer).length;
  const pass = done && correct >= Math.ceil(questions.length * 2 / 3);
  const nextLevel = HERO_LEVELS[HERO_LEVELS.findIndex((l) => l.level === level) + 1]?.level;

  useEffect(() => { setPicked({}); }, [level]);
  useEffect(() => { if (pass) onPass(); }, [pass, onPass]);

  return (
    <div className="rounded-3xl border-2 border-indigo-200 bg-indigo-50/40 p-5 space-y-3">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <h2 className="font-black">🏅 آزمون پایان سطح {level}</h2>
        <button onClick={onClose} className="text-xs font-black text-slate-500">بستن ✕</button>
      </div>
      {questions.map((q, i) => (
        <div key={i} className="rounded-2xl border bg-white p-3">
          <p className="text-sm font-bold leading-7">{faNum(i + 1)}. {q.q}</p>
          <div className="mt-2 grid sm:grid-cols-2 gap-2">
            {q.options.map((o, j) => (
              <button key={j} disabled={picked[i] !== undefined} onClick={() => setPicked({ ...picked, [i]: j })}
                className={`text-right rounded-xl border px-3 py-2 text-xs font-en ${picked[i] === undefined ? "border-slate-200 hover:bg-slate-50" : j === q.answer ? "border-emerald-400 bg-emerald-50" : picked[i] === j ? "border-rose-300 bg-rose-50" : "border-slate-200 text-slate-400"}`} dir="ltr">{o}</button>
            ))}
          </div>
        </div>
      ))}
      {done && (
        <p className={`text-sm font-black ${pass ? "text-emerald-700" : "text-rose-700"}`}>
          {pass ? `✅ قبول شدی! ${nextLevel ? `سطح ${nextLevel} باز شد.` : "همهٔ سطح‌ها را تمام کردی!"}` : `نتیجه: ${faNum(correct)} از ${faNum(questions.length)}. درس‌ها را مرور کن و دوباره بیا.`}
        </p>
      )}
    </div>
  );
}

export default function ZeroToHeroPage() {
  const [progress, setProgress] = useState<Progress>({});
  const [stats, setStats] = useState<Stats>({});
  const [statsLoaded, setStatsLoaded] = useState(false);
  const [unlocked, setUnlocked] = useState<HeroLevel[]>(["A1"]);
  const [level, setLevel] = useState<HeroLevel>("A1");
  const [activeId, setActiveId] = useState(HERO_LESSONS[0].id);
  const [goal, setGoal] = useState("all");
  const [examOpen, setExamOpen] = useState(false);
  const [reviewNote, setReviewNote] = useState("");

  useEffect(() => { setReviewNote(""); }, [activeId]);

  useEffect(() => {
    setProgress(readJson<Progress>(KEY, {}));
    setStats(readJson<Stats>(STATS_KEY, {}));
    setStatsLoaded(true);
    const p = readJson<Progress>(KEY, {});
    const stored = readJson<HeroLevel[]>(UNLOCK_KEY, ["A1"]);
    const keep: HeroLevel[] = Array.isArray(stored) && stored.length ? stored : ["A1"];
    // کاربرانی که از قبل درس‌هایی را کامل کرده‌اند نباید دسترسی سطح‌هایشان را از دست بدهند.
    // سطح بعد فقط با آزمون پایان سطح (یا دسترسی ذخیره‌شدهٔ قبلی) باز می‌شود.
    const derived = new Set<HeroLevel>(["A1", ...keep]);
    HERO_LEVELS.forEach((lv, i) => {
      const ls = HERO_LESSONS.filter((l) => l.level === lv.level);
      if (ls.some((l) => p[l.id])) derived.add(lv.level);
      // سطح بعد فقط وقتی از پیشرفت قدیمی باز شود که همهٔ درس‌های این سطح کامل شده باشند.
      if (ls.length > 0 && ls.every((l) => p[l.id])) {
        const next = HERO_LEVELS[i + 1]?.level;
        if (next) derived.add(next);
      }
    });
    const merged = HERO_LEVELS.map((lv) => lv.level).filter((lv) => derived.has(lv));
    setUnlocked(merged);
    try { localStorage.setItem(UNLOCK_KEY, JSON.stringify(merged)); } catch { /* ignore */ }
  }, []);

  const goalLevels = GOALS.find((g) => g.id === goal)?.levels ?? GOALS[0].levels;
  const lessons = HERO_LESSONS.filter((l) => l.level === level && goalLevels.includes(l.level));
  const active = HERO_LESSONS.find((l) => l.id === activeId) ?? HERO_LESSONS[0];
  const doneCount = HERO_LESSONS.filter((l) => progress[l.id]).length;
  const levelLessons = HERO_LESSONS.filter((l) => l.level === level);
  const levelDone = levelLessons.every((l) => progress[l.id]);

  function persistProgress(next: Progress) {
    setProgress(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignore */ }
  }

  function toggleDone(id: string, force?: boolean) {
    const lesson = HERO_LESSONS.find((l) => l.id === id);
    if (progress[id] && force !== true) {
      const n = { ...progress }; delete n[id]; persistProgress(n);
      if (lesson) removeLessonWordsFromReview(lesson);
      return;
    }
    if (!progress[id]) {
      persistProgress({ ...progress, [id]: true });
      addXP(15, "hero-course");
      if (lesson) {
        const added = addLessonWordsToReview(lesson);
        if (added > 0) setReviewNote(`${faNum(added)} واژه از این درس به کارت‌های مرور اضافه شد.`);
        else setReviewNote("واژه‌های این درس از قبل در کارت‌های مرور بودند.");
      }
    }
  }

  function quizDone(lesson: HeroLesson, correct: number, total: number, wrongs: { q: string; wrong: string; right: string }[]) {
    const next = { ...stats, [lesson.id]: recordQuizStat(stats[lesson.id], correct, total) };
    setStats(next);
    try { localStorage.setItem(STATS_KEY, JSON.stringify(next)); } catch { /* ignore */ }
    if (wrongs.length) {
      try {
        const existing = readErrorLog(localStorage.getItem(ERROR_LOG_KEY));
        const seeds = wrongs.map((w) => ({ wrong: w.wrong, right: w.right, note: `درس: ${lesson.titleFa} — ${w.q}`, cat: "دورهٔ صفر تا صد" }));
        localStorage.setItem(ERROR_LOG_KEY, JSON.stringify(upsertErrors(existing, seeds)));
      } catch { /* ignore */ }
    }
  }

  function passExam() {
    const idx = HERO_LEVELS.findIndex((l) => l.level === level);
    const next = HERO_LEVELS[idx + 1]?.level;
    if (next && !unlocked.includes(next)) {
      const u = [...unlocked, next];
      setUnlocked(u);
      try { localStorage.setItem(UNLOCK_KEY, JSON.stringify(u)); } catch { /* ignore */ }
      addXP(50, "hero-exam");
    }
  }

  // پیشنهاد امروز: درس ناتمام، اولویت با درس‌هایی که آزمونشان ضعیف بوده.
  const nextLesson = useMemo(() => {
    const pool = HERO_LESSONS.filter((l) => unlocked.includes(l.level) && !progress[l.id]);
    const weak = pool.find((l) => quizMode(stats[l.id]) === "weak");
    return weak ?? pool[0] ?? null;
  }, [progress, unlocked, stats]);

  const weakLessons = Object.values(stats).filter((s) => quizMode(s) === "weak").length;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="text-center mb-6">
        <h1 className="text-3xl md:text-4xl font-black">🏆 دورهٔ کامل صفر تا صد (A1 تا C2)</h1>
        <p className="text-slate-500 mt-2 text-sm">۳۰ درس، از الفبا تا تسلط؛ هر درس با نکته، مثال، تمرین و آزمون کوتاه</p>
        <p className="text-xs font-black text-indigo-700 mt-2">پیشرفت تو: {faNum(doneCount)} از {faNum(HERO_LESSONS.length)} درس</p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
        <span className="text-xs font-black text-slate-500">🎯 هدف یادگیری:</span>
        {GOALS.map((g) => (
          <button key={g.id} onClick={() => setGoal(g.id)}
            className={`px-3 py-1.5 rounded-full text-xs font-black border ${goal === g.id ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-slate-700"}`}>{g.label}</button>
        ))}
        <Link href="/placement" className="px-3 py-1.5 rounded-full text-xs font-black bg-amber-50 text-amber-800 border border-amber-200">🧪 تعیین سطح</Link>
      </div>

      {nextLesson && (
        <div className="rounded-3xl border bg-gradient-to-l from-indigo-50 to-white p-4 mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-black text-indigo-500">📅 پیشنهاد امروز</p>
            <p className="font-black text-sm mt-1">
              {stats[nextLesson.id] ? "🔁 مرور درس: " : "▶️ درس بعدی: "}
              {nextLesson.titleFa} ({nextLesson.level})
            </p>
            {weakLessons > 0 && <p className="text-[11px] text-slate-500 mt-1">دست‌کم {faNum(weakLessons)} درس آزمون ضعیف دارد. اول همان‌ها را مرور کن.</p>}
          </div>
          <button onClick={() => { setLevel(nextLesson.level); setActiveId(nextLesson.id); }}
            className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-black">شروع کن</button>
        </div>
      )}

      {(() => {
        const week = Object.values(stats).filter((s) => Date.now() - (s.at ?? 0) < 7 * 86400000);
        if (!week.length) return null;
        const c = week.reduce((n, s) => n + s.correct, 0);
        const t = week.reduce((n, s) => n + s.total, 0);
        return (
          <div className="rounded-3xl border bg-white p-4 mb-6 text-sm">
            <p className="font-black text-xs text-emerald-700">📊 گزارش هفتهٔ گذشته</p>
            <p className="mt-1 leading-7 text-slate-700">
              {faNum(week.length)} آزمون دادی و {faNum(c)} از {faNum(t)} پاسخ درست بود ({faNum(t ? Math.round((c / t) * 100) : 0)}٪).
              {t && c / t < 0.7 ? " این هفته درس‌های ضعیف را دوباره مرور کن." : " پیشرفت خوبی داری، ادامه بده!"}
            </p>
          </div>
        );
      })()}

      <div className="flex flex-wrap justify-center gap-2 mb-4">
        {HERO_LEVELS.map((lv) => {
          const count = HERO_LESSONS.filter((l) => l.level === lv.level && progress[l.id]).length;
          const locked = !unlocked.includes(lv.level);
          const total = HERO_LESSONS.filter((l) => l.level === lv.level).length;
          return (
            <button key={lv.level} disabled={locked} onClick={() => { setLevel(lv.level); const first = HERO_LESSONS.find((l) => l.level === lv.level); if (first) setActiveId(first.id); setExamOpen(false); }}
              className={`px-4 py-2 rounded-2xl text-sm font-black border ${locked ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed" : level === lv.level ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-slate-700 hover:bg-slate-50"}`}>
              {locked ? "🔒" : lv.emoji} {lv.level} — {lv.label} ({faNum(count)}/{faNum(total)})
            </button>
          );
        })}
        <Link href="/tutor" className="px-4 py-2 rounded-2xl text-sm font-black border bg-white text-slate-700 hover:bg-slate-50">🦉 از معلم بپرس</Link>
      </div>

      <p className="text-center text-xs text-slate-500 mb-6">
        {HERO_LEVELS.find((l) => l.level === level)?.desc}
        {unlocked.includes(level) && HERO_LEVELS[HERO_LEVELS.findIndex((l) => l.level === level) + 1] && !levelDone && " — برای باز شدن سطح بعد، درس‌های این سطح را کامل کن."}
      </p>

      {examOpen ? (
        <LevelExam level={level} onPass={passExam} onClose={() => setExamOpen(false)} />
      ) : (
        <div className="grid lg:grid-cols-[260px_1fr] gap-5">
          <div className="space-y-2">
            {lessons.length === 0 && <p className="text-xs text-slate-500">برای این هدف در این سطح درسی نیست. سطح دیگری را انتخاب کن.</p>}
            {lessons.map((l) => (
              <button key={l.id} onClick={() => setActiveId(l.id)}
                className={`w-full text-right rounded-2xl border p-3 ${activeId === l.id ? "border-indigo-400 bg-indigo-50" : "bg-white hover:bg-slate-50"}`}>
                <div className="text-sm font-black">{progress[l.id] ? "✅ " : ""}{l.titleFa}</div>
                <div className="font-en text-[11px] text-slate-400" dir="ltr">{l.titleEn}</div>
                {stats[l.id] && <div className="text-[10px] font-black text-slate-500 mt-1">آزمون: {faNum(stats[l.id].correct)}/{faNum(stats[l.id].total)}</div>}
              </button>
            ))}
            {levelDone && unlocked.includes(level) && (
              <button onClick={() => setExamOpen(true)} className="w-full rounded-2xl bg-amber-500 text-white p-3 text-sm font-black">🏅 آزمون پایان سطح {level}</button>
            )}
          </div>
          {statsLoaded ? <LessonView key={active.id} lesson={active} weak={quizMode(stats[active.id]) === "weak"} done={!!progress[active.id]} note={reviewNote} stat={stats[active.id]} onDone={() => toggleDone(active.id)} onQuizDone={(c, t, w) => quizDone(active, c, t, w)} /> : <div className="text-sm text-slate-500 text-center py-8">در حال بارگذاری آزمون...</div>}
        </div>
      )}
    </div>
  );
}
