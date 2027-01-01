"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { randomQuiz, quizForLevel, antonymQuiz, timeGreeting, TUTOR_CHIPS, recommendLesson, getUnitData, matchRoleplay, ROLEPLAYS, type RoleplayKey, type TutorQuizQ, type LessonPick, type TutorCtx } from "@/lib/tutor-local";
import { aiTutorAnswer, isAiFallbackDisabled, setAiFallbackDisabled } from "@/lib/ai-tutor";
import { phrasalQuiz, confusingQuiz, tenseQuiz, irregularQuiz, mistakesQuiz, collocationQuiz, prepositionQuiz, linkingQuiz, verbPatternQuiz, sentenceQuiz, wordFormQuiz, spellingQuiz, minimalPairQuiz, writingTemplateQuiz, readingQuiz, mixedQuiz } from "@/lib/quiz-more";
import { SENTENCE_BUILDERS } from "@/lib/sentence-builders";
import { STATS, faNum } from "@/lib/stats";
import { ALL_TIPS } from "@/lib/study-tips-all";
import type { SeedBook } from "@/lib/family-types";
import { speak, addXP, getDone, getProfile, shuffle } from "@/lib/client";
import { ShareButton } from "@/components/extras";
import { profileAnswer, recordDictation, recordQuiz, recordTranslation, inferSkill, skillRanks } from "@/lib/learner-profile";
import { coachSentence } from "@/lib/sentence-coach";
import { pickRoleplay, evaluateTurn, type Roleplay } from "@/lib/roleplay";
import { usUkQuiz } from "@/lib/us-vs-uk";
import { academicQuiz } from "@/lib/academic-words";
import { connectedQuiz } from "@/lib/connected-speech";
import { PAGES_EXPORT } from "@/lib/asset";
import { adaptiveQuestionCount, difficultyLabel, getAdaptiveLevel, recordAdaptiveScore, type Difficulty } from "@/lib/adaptive";

import { SpeakButtons } from "@/components/speak";
type Msg = { role: "user" | "tutor"; text: string; speakEn?: string; link?: { href: string; label: string } };
type Quiz = { list: TutorQuizQ[]; i: number; picked: number | null; score: number; fin: boolean };
type LStep = { t: "word"; en: string; fa: string; ph: string; exEn: string; emoji: string }
  | { t: "wq"; en: string; fa: string; options: string[]; answer: number }
  | { t: "story"; text: string } | { t: "sq"; q: TutorQuizQ }
  | { t: "gram" } | { t: "gq"; q: TutorQuizQ } | { t: "done" };
type Lesson = { pick: LessonPick; steps: LStep[]; i: number; picked: number | null; score: number; checks: number; level: Difficulty };
type Drill = { id: string; fa: string; en: string; formula: string; tip: string; tries: number };

const FA_DIGITS = ["۱", "۲", "۳", "۴"];

const normDict = (s: string) => s.toLowerCase().replace(/[^a-z' ]/g, " ").replace(/\s+/g, " ").trim();

const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

type AnswerReply = { text: string; speakEn?: string; link?: { href: string; label: string }; chips: string[]; startQuiz?: TutorQuizQ[]; noMatch?: boolean; ctx: TutorCtx };
type AskOpts = { done?: Record<string, unknown>; cefr?: string; ctx?: TutorCtx; name?: string; stats?: { done: number; streak: number } };

/** Ask the server route first; fall back to a lazy client chunk (e.g. static export). */
async function askTutor(text: string, opts: AskOpts): Promise<AnswerReply> {
  if (!PAGES_EXPORT) {
    try {
      const res = await fetch("/api/tutor/answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, opts }),
      });
      if (res.ok) {
        const data = (await res.json()) as { reply?: AnswerReply };
        if (data?.reply && typeof data.reply.text === "string") return data.reply;
      }
    } catch {}
  }
  const [{ smartAnswer }, { answerQuery }] = await Promise.all([import("@/lib/tutor-smart"), import("@/lib/tutor")]);
  let r = smartAnswer(text, opts);
  if (!r || r.noMatch) r = answerQuery(text, opts);
  return r;
}

function LessonPanel({ lesson, onPick, onNext, books }: {
  lesson: Lesson; onPick: (i: number) => void; onNext: () => void; books: SeedBook[];
}) {
  const s = lesson.steps[lesson.i];
  const total = lesson.steps.length;
  const totalQuestions = lesson.steps.filter((st) => st.t === "wq" || st.t === "sq" || st.t === "gq").length;
  const bar = Math.round(((lesson.i + 1) / total) * 100);
  const q = (s.t === "sq" || s.t === "gq") ? s.q : s.t === "wq"
    ? { qEn: `What does "${s.en}" mean?`, qFa: `«${s.en}» یعنی چی؟`, options: s.options, answer: s.answer, explainFa: `${s.en} یعنی ${s.fa}.`, bookFa: "", unitFa: "" } as TutorQuizQ
    : null;
  return (
    <div className="bg-white border-2 border-amber-300 rounded-2xl p-4 shadow anim-pop">
      <div className="flex justify-between text-[11px] font-black text-slate-500">
        <span>📖 تدریس: {lesson.pick.titleFa} • قدم {lesson.i + 1} از {total}</span><span>⭐ {lesson.score}</span>
      </div>
      <div className="mt-1 flex justify-end"><span data-testid="adaptive-level" className="inline-block px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-black">🎚️ سطح: {difficultyLabel(lesson.level)} • {faNum(totalQuestions)} سوال</span></div>
      <div className="mt-1.5 h-2 bg-amber-50 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-l from-amber-400 to-orange-500" style={{ width: `${bar}%` }} /></div>
      {s.t === "word" && (
        <div className="mt-2 text-center">
          <div className="text-5xl">{s.emoji}</div>
          <div className="font-en font-black text-2xl mt-1">{s.en}</div>
          <div className="font-en text-[11px] text-slate-400">{s.ph}</div>
          <div className="font-black text-lg mt-1">{s.fa}</div>
          <div className="font-en text-xs text-slate-500 mt-1" dir="ltr">“{s.exEn}”</div>
          <div className="mt-2 flex gap-2 justify-center">
            <SpeakButtons text={s.en} usLabel="🇺🇸 بشنو و تکرار کن" gbLabel="🇬🇧 بشنو و تکرار کن" />
            <button onClick={onNext} className="px-4 py-1.5 rounded-xl btn-magic text-white text-xs font-black">فهمیدم ←</button>
          </div>
        </div>
      )}
      {s.t === "story" && (
        <div className="mt-2">
          <div className="font-black text-sm">📖 گوش بده استاد می‌خواند:</div>
          <div className="font-en text-sm leading-7 mt-1 bg-slate-50 rounded-xl p-2" dir="ltr" style={{ textAlign: "left" }}>{s.text}</div>
          <div className="mt-2 flex gap-2 justify-center">
            <SpeakButtons text={s.text} usLabel="🇺🇸 پخش" gbLabel="🇬🇧 پخش" />
            <button onClick={onNext} className="px-4 py-1.5 rounded-xl btn-magic text-white text-xs font-black">فهمیدم ←</button>
          </div>
        </div>
      )}
      {s.t === "gram" && <GramStep pick={lesson.pick} onNext={onNext} books={books} />}
      {q && (
        <div className="mt-2">
          <div className="font-black text-sm">❓ {s.t === "wq" ? "یعنی چی؟" : s.t === "sq" ? "سوال داستان:" : "سوال گرامر:"}</div>
          <div className="font-en font-bold text-sm mt-0.5" dir="ltr" style={{ textAlign: "left" }}>{q.qEn}</div>
          <div className="mt-2 grid gap-1.5">
            {q.options.map((op, idx) => {
              const done = lesson.picked !== null;
              const isAns = done && idx === q.answer;
              const isWrong = lesson.picked === idx && idx !== q.answer;
              return (
                <button key={idx} onClick={() => onPick(idx)} disabled={done}
                  className={`text-right px-3 py-2 rounded-xl border-2 text-[13px] font-bold ${isAns ? "border-emerald-400 bg-emerald-50" : isWrong ? "border-rose-400 bg-rose-50" : "border-slate-100 bg-slate-50/60"}`}>
                  <span className="font-en font-black text-[11px] ml-1.5">{FA_DIGITS[idx]}.</span> {op}
                </button>
              );
            })}
          </div>
          {lesson.picked !== null && (
            <div className="mt-2">
              <div className="text-[12px] bg-amber-50 border border-amber-200 rounded-xl p-2">💡 {q.explainFa}</div>
              <button onClick={onNext} className="mt-2 w-full py-2.5 rounded-2xl btn-magic text-white font-black text-sm">بعدی ←</button>
            </div>
          )}
        </div>
      )}
      {s.t === "done" && (
        <div className="mt-2 text-center">
          <div className="text-5xl">🎉</div>
          <div className="font-black mt-1">تدریس تمام شد! نمره تمرین‌ها: {lesson.score}</div>
          <button onClick={onNext} className="mt-2 px-6 py-2.5 rounded-2xl btn-magic text-white font-black text-sm">🏁 پایان + ۴۰ XP</button>
        </div>
      )}
    </div>
  );
}

function GramStep({ pick, onNext, books }: { pick: LessonPick; onNext: () => void; books: SeedBook[] }) {
  const found = getUnitData(pick.level, pick.pos, books);
  if (!found) return null;
  const u = found.u;
  return (
    <div className="mt-2">
      <div className="font-black text-sm">🧠 گرامر: {u.gFa} <span className="font-en text-[11px] text-slate-400">{u.gEn}</span></div>
      <p className="text-[13px] text-slate-600 leading-7 mt-1">{u.gExplain}</p>
      <div className="mt-1 space-y-1">
        {u.gEx.slice(0, 2).map((g, i) => (
          <div key={i} className="w-full text-right bg-violet-50 border border-violet-100 rounded-xl px-3 py-1.5 text-[12px] flex items-center justify-between gap-2">
            <div><span className="font-en font-bold" dir="ltr">{g.en}</span> <span className="text-slate-500">• {g.fa}</span></div>
            <SpeakButtons text={g.en} />
          </div>
        ))}
      </div>
      <button onClick={onNext} className="mt-2 w-full py-2.5 rounded-2xl btn-magic text-white font-black text-sm">فهمیدم ←</button>
    </div>
  );
}

export default function TutorClient({ books }: { books: SeedBook[] }) {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
  const [chips, setChips] = useState<string[]>(["🗣️ «ممنون» به انگلیسی چی میشه؟", "📊 گزارش پیشرفتم", "🪄 این متن را تصحیح کن: I am agree with you and I have 20 years old.", "🚀 از صفر شروع کن", "📅 مرور امروز", "🧭 من کجای مسیرم؟", "🔍 چرا اشتباه کردم: I have 20 years old.", "🧭 برنامه هفتگی بساز", "✍️ این جمله را حرفه‌ای‌تر کن: I want to talk to you.", "🎓 یک واژه پیشرفته یادم بده", "📓 دفتر اشتباهاتم را مرور کن", "🔄 تمرین تبدیل جمله", "💎 چالش واژهٔ امروز", ...TUTOR_CHIPS, "🧭 مسیر صفر تا صد", "📅 چالش ۳۰ روزه", "🧩 فعل عبارتی", "🔀 فرق کلمات", "🚫 اشتباه رایج", "🧱 هم‌نشینی", "📍 حرف اضافه", "🏗️ ساختار جمله", "🧬 ساخت واژه", "✍️ تمرین جمله‌سازی", "🔤 املا", "🎧 تلفظ مشابه", "✉️ الگوی نوشتاری", "📖 متن بخوان", "🎭 نقش‌آفرینی", "📊 پروفایلم رو تحلیل کن", "🎯 آزمون تطبیقی", "🇺🇸🇬🇧 آزمون US/UK", "🎓 آزمون آکادمیک", "🎙️ آزمون گفتار پیوسته"]);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [drill, setDrill] = useState<Drill | null>(null);
  const [quizTopic, setQuizTopic] = useState("");
  const [missed, setMissed] = useState<string[]>([]);
  const [dict, setDict] = useState<{ en: string; src: string } | null>(null);
  const [dictIn, setDictIn] = useState("");
  const [dictRes, setDictRes] = useState<boolean | null>(null);
  const [tctx, setTctx] = useState<TutorCtx>(null);
  const [roleplay, setRoleplay] = useState<{ rp: Roleplay; i: number; score: number; done: boolean } | null>(null);
  const [cefr, setCefr] = useState("");
  const [aiDisabled, setAiDisabled] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState<boolean | null>(null);
  const bottom = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const chatLoaded = useRef(false);

  useEffect(() => {
    const w = window as any;
    setVoiceSupported(Boolean(w.SpeechRecognition || w.webkitSpeechRecognition));
  }, []);

  useEffect(() => {
    if (!PAGES_EXPORT) fetch("/api/achievements").then((r) => r.json()).then((d) => { if (d?.placed?.cefr) setCefr(d.placed.cefr); }).catch(() => {});
  }, []);

  // گفت‌وگوی ذخیره‌شده و زمان سلام فقط در مرورگر خوانده می‌شود تا رندر سرور و کلاینت یکی بماند.
  useEffect(() => {
    let nm = "";
    try { const pf = getProfile(); if (pf.name && pf.name !== "زبان‌آموز") nm = ` ${pf.name}`; } catch {}
    const base: Msg[] = [{
      role: "tutor",
      text: `${timeGreeting()}${nm}! 🦉 من «استاد هوهو» هستم؛ معلم هوشمند انگلیسی تو که ${faNum(STATS.lessons)} درس، ${faNum(STATS.words)} واژه، ${faNum(STATS.tenses)} زمان، ${faNum(STATS.phrasalVerbs)} فعل عبارتی، ${faNum(STATS.confusingPairs)} جفت کلمهٔ گیج‌کننده، ${faNum(STATS.mistakes)} اشتباه رایج، ${faNum(STATS.collocations)} هم‌نشینی، ${faNum(STATS.prepositions)} حرف اضافه، ${faNum(STATS.linkingWords)} کلمهٔ ربط، ${faNum(STATS.verbPatterns)} الگوی فعل، ${faNum(STATS.sentenceBuilders)} الگوی جمله، ${faNum(STATS.wordForms)} پیشوند/پسوند/ریشه، ${faNum(STATS.spelling)} قاعدهٔ املا، ${faNum(STATS.minimalPairs)} جفت صدا، ${faNum(STATS.writingTemplates)} قالب نوشتاری، ${faNum(STATS.readingPassages)} متن خواندنی و ${faNum(ALL_TIPS.length)} نکتهٔ یکتا، ${faNum(STATS.usUk)} تفاوت آمریکایی/بریتانیایی، ${faNum(STATS.academicWords)} واژهٔ آکادمیک، ${faNum(STATS.connectedSpeech)} قاعدهٔ گفتار پیوسته و ${faNum(STATS.missions)} مأموریت A1–C2 را بلدم!\nمی‌توانم از صفر شروع کنم، تلفظ را یاد بدهم، معنی هر فعل عبارتی را بگویم، خودت را معرفی کنی، یا آزمون بگیرم. بپرس، می‌خواهی چه چیزی یاد بگیری؟`,
    }];
    let initial = base;
    try {
      const raw = localStorage.getItem("lf_tutor_chat");
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr) && arr.length > 0) initial = arr.slice(-30);
      }
    } catch {}
    setMsgs(initial);
    setAiDisabled(isAiFallbackDisabled());
    chatLoaded.current = true;
  }, []);
  useEffect(() => { bottom.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, quiz, lesson]);

  // Persist chat so the tutor remembers the conversation after reopening (same device).
  useEffect(() => {
    if (!chatLoaded.current) return;
    try { if (msgs.length > 0) localStorage.setItem("lf_tutor_chat", JSON.stringify(msgs.slice(-30))); } catch {}
  }, [msgs]);

  const push = (m: Msg) => setMsgs((p) => [...p, m]);

  const startQuiz = (pool?: TutorQuizQ[], intro?: string) => {
    const list = pool ?? randomQuiz(books, 5);
    setQuizTopic(list[0]?.bookFa ?? "");
    setMissed([]);
    setQuiz({ list, i: 0, picked: null, score: 0, fin: false });
    push({ role: "tutor", text: intro ?? "باشه! 🎯 ۵ سوال از همه کتاب‌ها می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده. بزن بریم!" });
  };

  const startLesson = () => {
    const pick = recommendLesson(getDone(), cefr, books);
    const found = getUnitData(pick.level, pick.pos, books);
    if (!found) return;
    const { b, u } = found;
    const level = getAdaptiveLevel();
    const quizTarget = adaptiveQuestionCount(4, level);
    const includeGrammarQ = level !== "easy";
    const wordQCount = Math.max(0, quizTarget - 1 - (includeGrammarQ ? 1 : 0));
    const teach = u.vocab.slice(0, level === "easy" ? 3 : level === "hard" ? 5 : 4);
    const wrongCount = level === "easy" ? 2 : 3;
    const steps: LStep[] = [];
    teach.forEach((v) => steps.push({ t: "word", en: v.en, fa: v.fa, ph: v.ph, exEn: v.exEn, emoji: v.emoji }));
    shuffle([...u.vocab]).slice(0, wordQCount).forEach((v) => {
      const options = shuffle([v.fa, ...shuffle(u.vocab.filter((x) => x.en !== v.en)).slice(0, wrongCount).map((x) => x.fa)]);
      steps.push({ t: "wq", en: v.en, fa: v.fa, options, answer: options.indexOf(v.fa) });
    });
    steps.push({ t: "story", text: u.storyEn.split(".").slice(0, 2).join(". ").trim() + "." });
    const rq = u.questions.find((x) => x.kind === "reading") ?? u.questions[0];
    steps.push({ t: "sq", q: { ...rq, bookFa: b.titleFa, unitFa: u.titleFa, level: b.level, pos: u.position } });
    steps.push({ t: "gram" });
    if (includeGrammarQ) {
      const gq = u.questions.find((x) => x.kind === "grammar") ?? u.questions[1] ?? u.questions[0];
      steps.push({ t: "gq", q: { ...gq, bookFa: b.titleFa, unitFa: u.titleFa, level: b.level, pos: u.position } });
    }
    steps.push({ t: "done" });
    setLesson({ pick, steps, i: 0, picked: null, score: 0, checks: 0, level });
    push({ role: "tutor", text: `📖 باشه! قدم‌به‌قدم درس «${pick.titleFa}» (${pick.bookFa}) را با هم می‌خوانیم:${pick.review ? "\n(مرور دوباره برای قوی‌تر شدن! 💪)" : ""}\nقدم ۱ از ${steps.length}: واژه‌ها! خوب گوش بده و تکرار کن 🗣️`, speakEn: teach[0]?.en });
    if (teach[0]) speak(teach[0].en);
  };

  const lessonPick = (idx: number) => {
    if (!lesson || lesson.picked !== null) return;
    const s = lesson.steps[lesson.i];
    const answer = s.t === "wq" ? s.answer : (s.t === "sq" || s.t === "gq") ? s.q.answer : -1;
    if (answer < 0) return;
    const ok = idx === answer;
    if (ok) { addXP(5, "tutor"); setLesson({ ...lesson, picked: idx, score: lesson.score + 1, checks: lesson.checks + 1 }); }
    else setLesson({ ...lesson, picked: idx });
  };

  const lessonNext = () => {
    if (!lesson) return;
    const s = lesson.steps[lesson.i];
    if ((s.t === "wq" || s.t === "sq" || s.t === "gq") && lesson.picked === null) return;
    if (lesson.i + 1 >= lesson.steps.length) {
      const totalQ = lesson.steps.filter((st) => st.t === "wq" || st.t === "sq" || st.t === "gq").length;
      recordAdaptiveScore(lesson.score, totalQ);
      addXP(40, "tutor");
      const found = getUnitData(lesson.pick.level, lesson.pick.pos, books);
      push({ role: "tutor", text: `🎉 آفرین! تدریس «${lesson.pick.titleFa}» تمام شد!\nنمره تمرین‌ها: ${lesson.score} ✅\nحالا برو درس کامل را بخوان و آزمون بده تا تثبیت شود!`, link: found ? { href: `/learn/${lesson.pick.level * 100 + lesson.pick.pos}`, label: "رفتن به درس کامل 📖" } : undefined });
      setChips(["از من آزمون بگیر 📝", "📖 تدریس قدم‌به‌قدم", "یه داستان بگو 📖"]);
      setLesson(null);
      return;
    }
    const ni = lesson.i + 1;
    setLesson({ ...lesson, i: ni, picked: null });
    const ns = lesson.steps[ni];
    if (ns.t === "word") speak(ns.en);
    if (ns.t === "story") speak(ns.text);
  };

  const startDict = () => {
    const b = pick(books);
    const u = pick(b.units);
    const sents = u.storyEn.split(/(?<=[.!?])\s+/).map((x) => x.trim()).filter((x) => x.length >= 12 && x.length <= 110);
    const en = sents[0] ?? u.storyEn.split(".")[0] + ".";
    setDict({ en, src: `${b.titleFa} • ${u.titleFa}` });
    setDictIn(""); setDictRes(null);
    push({ role: "tutor", text: `🎧 دیکته! خوب گوش بده و جمله را بنویس:`, speakEn: en });
    speak(en);
  };
  const checkDict = () => {
    if (!dict || !dictIn.trim()) return;
    const ok = normDict(dictIn) === normDict(dict.en);
    setDictRes(ok);
    recordDictation(ok);
    if (ok) addXP(20, "tutor");
  };
  const [rp, setRp] = useState<{ key: RoleplayKey; step: number } | null>(null);

  const rpSay = (turn: { say: string; fa: string }) => {
    push({ role: "tutor", text: `${turn.say}\n(${turn.fa})`, speakEn: turn.say });
    speak(turn.say);
  };

  const startRp = (key: RoleplayKey) => {
    const rp0 = ROLEPLAYS[key];
    setRp({ key, step: 0 });
    push({ role: "tutor", text: `${rp0.title}\nمن «${rp0.role}» هستم، تو خودت باش! بعد از هر جمله من، تو هم بلند تکرار کن بعد بنویس «بعدی» 🗣️` });
    rpSay(rp0.turns[0]);
    setChips(["بعدی ▶", "تمام ⏹"]);
  };

  const advanceRp = (text: string) => {
    if (!rp) return;
    if (/تمام|توقف|بسه|پایان/.test(text)) {
      setRp(null);
      push({ role: "tutor", text: "آفرین بازیگر! 🎭 کارت عالی بود. فردا یک نقش تازه؟" });
      setChips(["بازی نقش 🎭", "از من آزمون بگیر 📝", "یه داستان بگو 📖"]);
      return;
    }
    const rp0 = ROLEPLAYS[rp.key];
    const next = rp.step + 1;
    if (next >= rp0.turns.length) {
      setRp(null);
      addXP(15, "tutor");
      push({ role: "tutor", text: "👏 bravo! نمایش تمام شد! +۱۵ XP گرفتی. حالا همین مکالمه را با یک دوست واقعی اجرا کن!", link: { href: "/dialogues", label: "مکالمه‌های بیشتر 💬" } });
      setChips(["بازی نقش 🎭", "از من آزمون بگیر 📝", "📖 تدریس قدم‌به‌قدم"]);
      return;
    }
    setRp({ ...rp, step: next });
    rpSay(rp0.turns[next]);
    setChips(next + 1 >= rp0.turns.length ? ["پایان 🎬"] : ["بعدی ▶", "تمام ⏹"]);
  };

  const startVoice = () => {
    const w = typeof window !== "undefined" ? (window as any) : null;
    const SR = w ? w.SpeechRecognition || w.webkitSpeechRecognition : null;
    if (!SR) {
      setVoiceSupported(false);
      setListening(false);
      inputRef.current?.focus();
      return;
    }
    let rec: any;
    try {
      rec = new SR();
    } catch {
      setVoiceSupported(false);
      setListening(false);
      inputRef.current?.focus();
      return;
    }
    rec.lang = "fa-IR";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    setListening(true);
    rec.onresult = (e: any) => {
      const t = String(e.results?.[0]?.[0]?.transcript ?? "").trim();
      setListening(false);
      if (!t) return;
      setInput(t);
      send(t);
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    try { rec.start(); } catch {
      setListening(false);
      setVoiceSupported(false);
      inputRef.current?.focus();
    }
  };

  const send = async (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    push({ role: "user", text });
    setInput("");
    if (/رها کن|انصراف/.test(text) && (drill || roleplay)) {
      if (drill) setDrill(null);
      if (roleplay) setRoleplay(null);
      push({ role: "tutor", text: "باشه، تمرین را رها کردیم. هر وقت خواستی دوباره بگیر! 😊" });
      setChips(["🎭 نقش‌آفرینی", "✍️ تمرین جمله‌سازی", "آزمون تطبیقی 🎯"]);
      return;
    }
    if (roleplay && !roleplay.done) {
      const { rp, i, score } = roleplay;
      const turn = rp.turns[i];
      const ev = evaluateTurn(turn, text);
      const nextScore = score + ev.score;
      if (ev.ok) addXP(10, "tutor");
      push({ role: "tutor", text: ev.feedback, speakEn: ev.model, link: { href: rp.link, label: "مرور مربوطه 📚" } });
      if (i + 1 >= rp.turns.length) {
        setRoleplay(null);
        addXP(25, "tutor");
        push({ role: "tutor", text: `🏁 نقش‌آفرینی «${rp.titleFa}» تمام شد! میانگین: ${faNum(Math.round(nextScore / rp.turns.length))} از ۱۰۰
💡 ${rp.tip}
حالا یک بار دیگر همان نقش را امتحان کن تا روان‌تر شود! 🎭`, link: { href: rp.link, label: `تمرین بیشتر: ${rp.titleFa} 📚` } });
        setChips(["🎭 نقش‌آفرینی دوباره", "آزمون تطبیقی 🎯", "📊 پروفایلم رو تحلیل کن"]);
      } else setRoleplay({ ...roleplay, i: i + 1, score: nextScore });
      return;
    }
    if (/نقش.?آفرینی|شبیه.?سازی مکالمه|تمرین مکالمه|مکالمه.*تمرین|رول.?پلی/.test(text)) {
      const rp = pickRoleplay(text);
      const first = rp.turns[0];
      setRoleplay({ rp, i: 0, score: 0, done: false });
      push({ role: "tutor", text: `🎭 نقش‌آفرینی: «${rp.titleFa}» (${rp.level})
📍 ${rp.setting}
🧑 نقش تو: ${rp.role} • 🎯 هدف: ${rp.goal}

من شروع می‌کنم؛ پاسخ تو را بررسی و تصحیح می‌کنم. برای خروج بگو «رها کن».

🦉 ${first.tutor}
(${first.tutorFa})
💡 ${first.hint}`, speakEn: first.tutor });
      return;
    }
    const prof = profileAnswer(text);
    if (prof) {
      if (prof.startQuiz?.length) {
        startQuiz(prof.startQuiz, prof.text);
        if (prof.adaptive) setQuizTopic("آزمون تطبیقی 🎯");
      } else push({ role: "tutor", text: prof.text, link: prof.link });
      setChips(prof.chips);
      return;
    }
    if (/مرور غلط‌ها|غلط‌های آزمون/.test(text) && missed.length) {
      push({ role: "tutor", text: `📌 نکته‌هایی که در آزمون آخر لغزید:\n${missed.slice(0, 5).map((m, i) => `${i + 1}) ${m}`).join("\n")}\n\nهر یک را یک بار بلند بخوان، بعد دوباره آزمون بده! 💪` });
      return;
    }
    if (drill) {
      const norm = (x: string) => x.toLowerCase().replace(/[^a-z' ]/g, " ").replace(/\s+/g, " ").trim();
      const want = norm(drill.en).split(" ").filter(Boolean);
      const got = norm(text).split(" ").filter(Boolean);
      const hits = want.filter((w) => got.includes(w)).length;
      const score = want.length ? hits / want.length : 0;
      const extra = got.filter((w) => !want.includes(w)).length;
      const ok = score >= 0.75 && got.length >= want.length - 2 && extra <= Math.max(2, want.length / 2);
      if (ok) {
        addXP(20, "tutor");
        recordTranslation(true);
        speak(drill.en);
        push({ role: "tutor", text: `🎉 آفرین! جملهٔ درست:\n✅ ${drill.en}\n(${drill.fa})\n💡 ${drill.tip}`, speakEn: drill.en, link: { href: "/sentence-builders", label: "همهٔ الگوهای جمله 🏗️" } });
        setDrill(null);
        setChips(["✍️ تمرین جمله‌سازی", "🏗️ ساختار جمله", "آزمونش بگیر 📝"]);
        return;
      }
      const tries = drill.tries + 1;
      const coach = coachSentence(text, drill.en, drill.formula, drill.tip);
      recordTranslation(false);
      if (tries >= 2) {
        speak(drill.en);
        push({ role: "tutor", text: `💪 نزدیک بود! تشخیص من (${faNum(coach.score)}٪):\n${coach.tags.length ? coach.notes.map((x) => `• ${x}`).join("\n") + "\n" : ""}✅ الگوی درست: ${drill.en}\n(${drill.fa})\n💡 ${drill.tip}\n\nهمین جمله را ۳ بار بلند بگو، بعد تمرین بعدی!`, speakEn: drill.en });
        setDrill(null);
        setChips(["✍️ تمرین جمله‌سازی", "🏗️ ساختار جمله", "آزمونش بگیر 📝"]);
      } else {
        push({ role: "tutor", text: `🤔 هنوز یک چیز کم است! تشخیص من (${faNum(coach.score)}٪):\n${coach.tags.length ? coach.notes.map((x) => `• ${x}`).join("\n") + "\n" : ""}یادآوری: ${drill.formula}\nمعنی: «${drill.fa}»\nیک بار دیگر امتحان کن 💡` });
        setDrill({ ...drill, tries });
      }
      return;
    }
    if (/تمرین ترجمه|تمرین جمله|جمله.?سازی|ترجمه بده|ساخت جمله تمرین/i.test(text)) {
      const b = pick(SENTENCE_BUILDERS);
      setDrill({ id: b.id, fa: b.exFa, en: b.exEn, formula: b.formula, tip: b.tip, tries: 0 });
      push({ role: "tutor", text: `✍️ تمرین جمله‌سازی (${b.level}):\nاین فکر را به انگلیسی بساز:\n«${b.exFa}»\n\nیادآوری: ${b.formula}\nفقط جملهٔ انگلیسی را بنویس، من تصحیح می‌کنم! 🎯` });
      return;
    }
    if (/دیکته|املا بگیر|گوش بده و بنویس/.test(text)) { startDict(); return; }
    if (rp) { advanceRp(text); return; }
    {
      const rk = matchRoleplay(text);
      if (rk) { startRp(rk); return; }
    }
    if (/تدریس|قدم.?به.?قدم|درس بده/.test(text)) { startLesson(); return; }
    if (/آزمون متضاد|تست متضاد|کوییز متضاد|متضاد.*آزمون/.test(text)) { startQuiz(antonymQuiz(5), "باشه! 🎯 ۵ سوال متضاد می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده!"); return; }
    if (/آزمون (?:فعل|افعال) عبارتی|تست (?:فعل|افعال) عبارتی|کوییز (?:فعل|افعال) عبارتی/.test(text)) { startQuiz(phrasalQuiz(5), "باشه! 🧩 ۵ سوال فعل عبارتی می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده. بزن بریم!"); return; }
    if (/آزمون (?:کلمات|واژه.?های) (?:اشتباه|گیج.?کننده)|آزمون فرق|تست فرق کلمات|کوییز کلمات/.test(text)) { startQuiz(confusingQuiz(5), "باشه! 🔀 ۵ سوال کلمات گیج‌کننده می‌پرسم. کلمهٔ درست را انتخاب کن!"); return; }
    if (/آزمون زمان|تست زمان|کوییز زمان|آزمون ۱۲ زمان|آزمون 12 زمان/.test(text)) { startQuiz(tenseQuiz(5), "باشه! 🕰️ ۵ سوال زمان‌ها می‌پرسم. زمان درست را انتخاب کن!"); return; }
    if (/آزمون (?:افعال )?بی.?قاعده|تست (?:افعال )?بی.?قاعده|کوییز افعال/.test(text)) { startQuiz(irregularQuiz(5), "باشه! 📕 ۵ سوال فعل بی‌قاعده می‌پرسم. شکل درست را انتخاب کن!"); return; }
    if (/آزمون اشتباه|تست اشتباه|آزمون غلط|کوییز اشتباه/.test(text)) { startQuiz(mistakesQuiz(5), "باشه! 🚫 ۵ سوال از اشتباه‌های رایج می‌پرسم. جملهٔ درست را انتخاب کن!"); return; }
    if (/آزمون (?:هم.?نشینی|ترکیب)|تست (?:هم.?نشینی|ترکیب)|کوییز (?:هم.?نشینی|ترکیب)/.test(text)) { startQuiz(collocationQuiz(5), "باشه! 🧱 ۵ سوال هم‌نشینی می‌پرسم. ترکیب درست را انتخاب کن!"); return; }
    if (/آزمون (?:حرف اضافه|حروف اضافه)|تست (?:حرف اضافه|حروف اضافه)|کوییز (?:حرف اضافه|حروف اضافه)/.test(text)) { startQuiz(prepositionQuiz(5), "باشه! 📍 ۵ سوال حرف اضافه می‌پرسم. جملهٔ درست را انتخاب کن!"); return; }
    if (/آزمون (?:کلمه.?های? ربط|کلمات ربط|پیوند)|تست (?:کلمه.?های? ربط|کلمات ربط|پیوند)|کوییز (?:کلمه.?های? ربط|کلمات ربط|پیوند)/.test(text)) { startQuiz(linkingQuiz(5), "باشه! 🔗 ۵ سوال کلمه‌های ربط می‌پرسم. جای خالی را پر کن!"); return; }
    if (/آزمون (?:الگوی فعل|مصدر|gerund)|تست (?:الگوی فعل|مصدر)|کوییز (?:الگوی فعل|ing)/.test(text)) { startQuiz(verbPatternQuiz(5), "باشه! 🧩 ۵ سوال الگوی فعل می‌پرسم. جملهٔ درست را انتخاب کن!"); return; }
    if (/آزمون (?:ساختار جمله|ترتیب کلمات|جمله.?سازی)|تست (?:ساختار جمله|جمله.?سازی)|کوییز (?:ساختار جمله|جمله.?سازی)/.test(text)) { startQuiz(sentenceQuiz(5), "باشه! 🏗️ ۵ سوال ساختار جمله می‌پرسم. جملهٔ درست را انتخاب کن!"); return; }
    if (/آزمون (?:ساخت واژه|پیشوند|پسوند|ریشه)|تست (?:ساخت واژه|پیشوند|پسوند|ریشه)|کوییز (?:ساخت واژه|پیشوند|پسوند|ریشه)/.test(text)) { startQuiz(wordFormQuiz(5), "باشه! 🧬 ۵ سوال ساخت واژه می‌پرسم. معنی درست را انتخاب کن!"); return; }
    if (/آزمون (?:امل|هجی)|تست (?:امل|هجی)|کوییز (?:امل|هجی)/.test(text)) { startQuiz(spellingQuiz(5), "باشه! 🔤 ۵ سوال املا می\u200cپرسم. شکل درست را انتخاب کن!"); return; }
    if (/آزمون (?:تلفظ|جفت صدا)|تست (?:تلفظ|جفت صدا)|کوییز (?:تلفظ|جفت صدا)/.test(text)) { startQuiz(minimalPairQuiz(5), "باشه! 🎧 ۵ سوال تلفظ مقایسه‌ای می\u200cپرسم. معنی درست را انتخاب کن!"); return; }
    if (/آزمون (?:نوشتار|کلمات کلیدی)|تست نوشتار|کوییز نوشتار/.test(text)) { startQuiz(writingTemplateQuiz(5), "باشه! ✉️ ۵ سوال عبارت‌های نوشتاری می\u200cپرسم. عبارت مناسب را انتخاب کن!"); return; }
    if (/آزمون (?:درک مطلب|خواندن|متن)|تست (?:درک مطلب|خواندن)|کوییز (?:درک مطلب|خواندن)/.test(text)) { startQuiz(readingQuiz(5), "باشه! 📖 ۵ سوال درک مطلب از متن‌های درجه\u200cبندی‌شده می\u200cپرسم!"); return; }
    if (/آزمون (?:آمریکایی|بریتانیایی|US|UK|تفاوت لهجه)/i.test(text)) { startQuiz(usUkQuiz(5), "باشه! 🇺🇸🇬🇧 ۵ سوال دربارهٔ تفاوت آمریکایی و بریتانیایی می\u200cپرسم!"); return; }
    if (/آزمون (?:آکادمیک|حرفه‌ای|تخصصی|آیلتس)/.test(text)) { startQuiz(academicQuiz(5), "باشه! 🎓 ۵ سوال از واژگان آکادمیک و حرفه‌ای می\u200cپرسم!"); return; }
    if (/آزمون (?:گفتار پیوسته|آهنگ|تکیه|صداهای پیوسته)/.test(text)) { startQuiz(connectedQuiz(5), "باشه! 🎙️ ۵ سوال از قواعد گفتار پیوسته و آهنگ صدا می\u200cپرسم!"); return; }
    if (/آزمون ترکیبی|آزمون جامع|تست ترکیبی/.test(text)) { startQuiz(mixedQuiz(5), "باشه! 🎯 ۵ سوال ترکیبی از موضوعات گوناگون می\u200cپرسم!"); return; }
    if (/آزمون آزمایشی|آزمون سطح.?بندی|mock exam/i.test(text)) {
      const r = await askTutor(text, { done: getDone(), cefr, ctx: tctx });
      if (r.link?.href === "/mock-exam") { setTctx(r.ctx); push({ role: "tutor", text: r.text, link: r.link }); setChips(r.chips); return; }
    }
    if (/آزمون|تست|کوییز|امتحان|از من (?:یک )?سوال بپرس/.test(text)) {
      const lv = quizForLevel(text, books);
      if (lv) { startQuiz(lv.list, `باشه! 🎯 ۵ سوال ${lv.label} می‌پرسم. با دکمه یا کلید ۱ تا ۴ جواب بده. بزن بریم!`); return; }
      startQuiz(); return;
    }
    const dn = getDone();
    const me = getProfile();
    const opts = { done: dn, cefr, ctx: tctx, name: me.name, stats: { done: Object.keys(dn).length, streak: me.streak || 0 } };
    const r = await askTutor(text, opts);
    setTctx(r.ctx);
    if (r.noMatch) {
      push({ role: "tutor", text: "🤔 دارم فکر می‌کنم..." });
      const ai = await aiTutorAnswer(text);
      setMsgs((p) => {
        const copy = [...p];
        for (let i = copy.length - 1; i >= 0; i--) {
          if (copy[i].role === "tutor" && copy[i].text === "🤔 دارم فکر می‌کنم...") {
            copy[i] = ai
              ? { role: "tutor", text: `${ai}\n\n(پاسخ هوش مصنوعی از سرویس خارجی — ممکن است نیاز به بررسی داشته باشد)` }
              : { role: "tutor", text: r.text, speakEn: r.speakEn, link: r.link };
            break;
          }
        }
        return copy;
      });
      setChips(r.chips);
      return;
    }
    push({ role: "tutor", text: r.text, speakEn: r.speakEn, link: r.link });
    setChips(r.chips);
    if (r.speakEn) speak(r.speakEn);
    if (r.startQuiz && r.startQuiz.length) startQuiz(r.startQuiz);
  };

  const pickQuiz = (idx: number) => {
    if (!quiz || quiz.picked !== null || quiz.fin) return;
    const q = quiz.list[quiz.i];
    const ok = idx === q.answer;
    if (ok) { addXP(10, "tutor"); }
    else setMissed((m) => [...m, `${q.qFa} → ${q.explainFa.split("\n")[0]}`]);
    setQuiz({ ...quiz, picked: idx, score: ok ? quiz.score + 1 : quiz.score });
  };

  const nextQuiz = () => {
    if (!quiz) return;
    if (quiz.i + 1 >= quiz.list.length) {
      setQuiz({ ...quiz, fin: true });
      recordQuiz(inferSkill(quizTopic), quiz.score, quiz.list.length);
      addXP(30, "tutor");
      const topicLink: Record<string, { href: string; label: string }> = {
        "املای دشوار 🔤": { href: "/spelling", label: "مرور قواعد املا 🔤" },
        "تلفظ مقایسه‌ای 🎧": { href: "/minimal-pairs", label: "مرور حداقل جفت‌ها 🎧" },
        "الگوی نوشتاری ✉️": { href: "/writing-templates", label: "مرور الگوهای نوشتاری ✉️" },
        "درک مطلب 📖": { href: "/reading", label: "مرور متن‌های خواندنی 📖" },
        "تفاوت US / UK 🇺🇸🇬🇧": { href: "/us-vs-uk", label: "مرور تفاوت‌های US/UK 🇺🇸🇬🇧" },
        "واژگان آکادمیک 🎓": { href: "/academic-words", label: "مرور واژگان آکادمیک 🎓" },
        "گفتار پیوسته 🎙️": { href: "/connected-speech", label: "مرور گفتار پیوسته 🎙️" },
        "آزمون تطبیقی 🎯": { href: "/progress", label: "دیدن پروفایل یادگیری 📊" },
        "هم‌نشینی‌ها 🧱": { href: "/collocations", label: "مرور هم‌نشینی‌ها 🧱" },
        "حرف اضافه 📍": { href: "/prepositions", label: "مرور حرف اضافه‌ها 📍" },
      };
      const advice = quiz.score >= 4 ? "فوق‌العاده‌ای ستاره من! 🌟" : quiz.score >= 2 ? "خوب بود! یه کم مرور و دوباره! 💪" : "اشکالی ندارد! با هم مرور می‌کنیم 📚";
      const reviewTip = missed.length ? `\n\n📌 ${missed.length} نکته برای مرور: بگو «مرور غلط‌ها» تا تک‌تکشان را ببینی.` : "";
      push({ role: "tutor", text: `🏁 آزمون${quizTopic ? ` «${quizTopic}»` : ""} تمام شد! نمره‌ات: ${quiz.score} از ${quiz.list.length}\n${advice}${reviewTip}${quiz.score < 4 ? "\n\nقدم بعدی: یک بار مرور، سپس آزمون دوباره." : ""}`, link: topicLink[quizTopic] });
      setChips(missed.length ? ["مرور غلط‌ها 📌", "دوباره آزمون بگیر 📝", "آزمون ترکیبی 🎯"] : ["دوباره آزمون بگیر 📝", "آزمون ترکیبی 🎯", "یه داستان بگو 📖"]);
    } else setQuiz({ ...quiz, i: quiz.i + 1, picked: null });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      const n = ["1", "2", "3", "4"].indexOf(e.key);
      if (n < 0) return;
      const curQ = quiz && !quiz.fin ? quiz.list[quiz.i] : null;
      if (curQ && quiz && quiz.picked === null && n < curQ.options.length) { pickQuiz(n); return; }
      if (lesson && lesson.picked === null) {
        const s = lesson.steps[lesson.i];
        const len = s.t === "wq" ? s.options.length : (s.t === "sq" || s.t === "gq") ? s.q.options.length : 0;
        if (n < len) lessonPick(n);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const q = quiz && !quiz.fin ? quiz.list[quiz.i] : null;

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <div className="rounded-[2rem] overflow-hidden border shadow-xl bg-white">
        <div className="btn-magic text-white px-6 py-4 flex items-center gap-3">
          <span className="text-4xl anim-wiggle inline-block">🦉</span>
          <div>
            <h1 className="font-black text-lg">استاد هوهو — معلم هوشمند تو</h1>
            <div className="text-[11px] text-white/75 font-bold">{faNum(STATS.words)} واژه • {faNum(STATS.lessons)} درس • {faNum(STATS.tenses)} زمان • {faNum(STATS.phrasalVerbs)} فعل عبارتی • {faNum(STATS.collocations)} هم‌نشینی • {faNum(STATS.sentenceBuilders)} الگوی جمله • {faNum(STATS.spelling)} املا • {faNum(STATS.readingPassages)} متن • تصحیح جمله ✍️</div>
          </div>
          <span className="mr-auto text-[11px] font-black bg-white/20 px-3 py-1 rounded-full">📊 دقت {faNum(skillRanks().overall)}٪</span>
          <button onClick={() => { const next = !aiDisabled; setAiDisabled(next); setAiFallbackDisabled(next); }} className="text-[11px] font-black bg-white/20 px-3 py-1 rounded-full hover:bg-white/30" title="پاسخ هوش مصنوعی از یک سرویس خارجی است و ممکن است نادرست باشد. به‌صورت پیش‌فرض خاموش است.">
            {aiDisabled ? "🤖 هوش مصنوعی: خاموش (پیش‌فرض)" : "🤖 هوش مصنوعی: روشن (خارجی)"}
          </button>
        </div>

        <div className="h-[52vh] overflow-y-auto p-4 space-y-3 bg-slate-50 scrollbar-cute">
          {msgs.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-start flex-row-reverse" : "justify-start"}`}>
              <span className="text-2xl ml-2 shrink-0">{m.role === "user" ? "🧒" : "🦉"}</span>
              <div data-testid="tutor-message" className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-7 whitespace-pre-line shadow ${m.role === "user" ? "btn-magic text-white" : "bg-white border"}`}>
                <div className="font-bold">{m.text}</div>
                <div className="mt-1.5 flex gap-1.5 flex-wrap">
                  {m.speakEn && <SpeakButtons text={m.speakEn!} usLabel="🇺🇸 تلفظ" gbLabel="🇬🇧 تلفظ" />}
                  {m.link && <Link href={m.link.href} className={`text-[11px] font-black px-2.5 py-1 rounded-lg ${m.role === "user" ? "bg-white/20" : "bg-amber-100 text-amber-800"}`}>{m.link.label}</Link>}
                </div>
              </div>
            </div>
          ))}

          {q && (
            <div className="bg-white border-2 border-indigo-200 rounded-2xl p-4 shadow anim-pop">
              <div className="flex justify-between text-[11px] font-black text-slate-500"><span>سوال {quiz!.i + 1} از {quiz!.list.length} • {q.bookFa}</span><span>⭐ {quiz!.score}</span></div>
              <div className="mt-1 font-black text-sm">{q.qFa}</div>
              <div className="font-en font-bold text-sm mt-0.5" dir="ltr" style={{ textAlign: "left" }}>{q.qEn}</div>
              <div className="mt-2 grid gap-1.5">
                {q.options.map((op, idx) => {
                  const done = quiz!.picked !== null;
                  const isAns = done && idx === q.answer;
                  const isWrong = quiz!.picked === idx && idx !== q.answer;
                  return (
                    <button key={idx} onClick={() => pickQuiz(idx)} disabled={done}
                      className={`text-right px-3 py-2 rounded-xl border-2 text-[13px] font-bold ${isAns ? "border-emerald-400 bg-emerald-50" : isWrong ? "border-rose-400 bg-rose-50" : "border-slate-100 bg-slate-50/60"}`}>
                      <span className="font-en font-black text-[11px] ml-1.5">{FA_DIGITS[idx]}.</span> {op}
                    </button>
                  );
                })}
              </div>
              {quiz!.picked !== null && (
                <div className="mt-2">
                  <div className="text-[12px] bg-amber-50 border border-amber-200 rounded-xl p-2">💡 {q.explainFa} <span className="text-slate-400">({q.unitFa})</span></div>
                  <button onClick={nextQuiz} className="mt-2 w-full py-2.5 rounded-2xl btn-magic text-white font-black text-sm">{quiz!.i + 1 >= quiz!.list.length ? "🏁 پایان" : "بعدی ←"}</button>
                </div>
              )}
            </div>
          )}
          {quiz?.fin && (
            <div className="flex justify-center"><ShareButton text={`🦉 استاد هوهو از من آزمون گرفت: ${quiz.score} از ${quiz.list.length} 🏆`} /></div>
          )}
          {lesson && <LessonPanel lesson={lesson} onPick={lessonPick} onNext={lessonNext} books={books} />}
          {dict && (
            <div className="bg-white border-2 border-teal-300 rounded-2xl p-4 shadow anim-pop">
              <div className="text-[11px] font-black text-slate-500">🎧 دیکته • {dict.src}</div>
              <div className="mt-2 flex gap-2">
                <SpeakButtons text={dict.en} className="flex-1" btnClass="flex-1 py-2.5 rounded-2xl text-sm font-black" usLabel="🇺🇸 گوش بده" gbLabel="🇬🇧 گوش بده" />
                <button onClick={startDict} className="px-4 py-2.5 rounded-2xl bg-slate-100 font-black text-sm">🔀 جمله جدید</button>
              </div>
              <div className="mt-2 flex gap-2">
                <input value={dictIn} onChange={(e) => setDictIn(e.target.value)} onKeyDown={(e) => e.key === "Enter" && checkDict()} placeholder="...هرچه شنیدی بنویس" dir="ltr" style={{ textAlign: "left" }} className="flex-1 min-w-0 px-4 py-2.5 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold text-sm font-en" />
                <button onClick={checkDict} className="px-5 py-2.5 rounded-2xl btn-magic text-white font-black text-sm">✓</button>
              </div>
              {dictRes !== null && (
                <div className={`mt-2 text-[13px] rounded-xl p-2.5 font-bold ${dictRes ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-600"}`}>
                  {dictRes ? "🌟 دقیق بود! +۲۰ XP" : (<><span>💪 درستش: </span><span className="font-en" dir="ltr">{dict.en}</span></>)}
                </div>
              )}
            </div>
          )}
          <div ref={bottom} />
        </div>

        <div className="p-3 border-t bg-white">
          <div className="flex gap-1.5 overflow-x-auto scrollbar-cute pb-2">
            {[...new Set(chips)].map((c) => (
              <button key={c} onClick={() => send(c)} className="whitespace-nowrap text-[12px] font-black bg-indigo-50 text-indigo-700 border border-indigo-100 px-3 py-1.5 rounded-full hover:bg-indigo-100">{c}</button>
            ))}
          </div>
          <div className="flex gap-2">
            <input ref={inputRef} data-testid="tutor-input" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send(input)}
              placeholder="...از استاد بپرس (مثل: apple یعنی چی؟ / قبض آب را چطور بگم؟)" className="flex-1 px-4 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold text-sm" />
            <button onClick={startVoice} aria-label="ورودی صوتی" aria-disabled={voiceSupported === false} className={`px-4 py-3 rounded-2xl font-black text-sm ${listening ? "bg-rose-500 text-white animate-pulse" : voiceSupported === false ? "bg-slate-50 text-slate-300" : "bg-slate-100 text-slate-600"}`} title={voiceSupported === false ? "ورودی صوتی در این مرورگر نیست؛ تایپ کن" : "ورودی صوتی"}>🎤</button>
            <button data-testid="tutor-send" onClick={() => send(input)} className="px-5 py-3 rounded-2xl btn-magic text-white font-black">➤</button>
          </div>
          {voiceSupported === false && (
            <p data-testid="voice-fallback" className="mt-1.5 text-[10px] font-bold text-slate-400">🎤 ورودی صوتی در این مرورگر نیست؛ سوال را همین‌جا تایپ کن.</p>
          )}
        </div>
      </div>
      <p className="text-center text-[11px] text-slate-400 font-bold mt-3">استاد هوهو همه مطالب {faNum(STATS.books)} کتاب را بلد است و بدون اینترنت هم جواب می‌دهد 🦉✨</p>
    </div>
  );
}
