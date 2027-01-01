"use client";
import { useCallback, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { wordCount, type PracticeSentence } from "@/lib/practice-utils";
import { diffWords, type DiffResult } from "@/lib/dictation";
import { DiffTokens, DiffLegend } from "@/components/sentence-diff";
import { SpeakButtons } from "@/components/speak";
import { addXP, shuffle, speak } from "@/lib/client";
import { useClientValue, useStoredValue, writeStored } from "@/lib/browser";
import { faNum } from "@/lib/stats";

type Band = { id: string; label: string; min: number; max: number };
const BANDS: Band[] = [
  { id: "short", label: "کوتاه (۲–۵ واژه)", min: 2, max: 5 },
  { id: "medium", label: "متوسط (۶–۸ واژه)", min: 6, max: 8 },
  { id: "long", label: "بلند (۹–۱۲ واژه)", min: 9, max: 12 },
];

const LEVEL_FA = ["استارتر", "کتاب ۱", "کتاب ۲", "کتاب ۳", "کتاب ۴", "کتاب ۵"];

type RecognitionResultLike = { 0: { transcript: string }; length: number };
type RecognitionEventLike = { resultIndex: number; results: ArrayLike<RecognitionResultLike> };
type RecognitionLike = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((e: RecognitionEventLike) => void) | null;
  onend: (() => void) | null;
  onerror: ((e: { error?: string }) => void) | null;
};

type SpeechWindow = {
  SpeechRecognition?: new () => RecognitionLike;
  webkitSpeechRecognition?: new () => RecognitionLike;
};

function poolFor(bandId: string, PRACTICE_SENTENCES: PracticeSentence[]): PracticeSentence[] {
  const band = BANDS.find((b) => b.id === bandId) ?? BANDS[0];
  const list = PRACTICE_SENTENCES.filter((s) => {
    const n = wordCount(s.en);
    return n >= band.min && n <= band.max;
  });
  return list.length ? list : PRACTICE_SENTENCES;
}

function pickNext(bandId: string, PRACTICE_SENTENCES: PracticeSentence[], prev?: string): PracticeSentence {
  const list = poolFor(bandId, PRACTICE_SENTENCES);
  const options = list.filter((s) => s.en !== prev);
  const from = options.length ? options : list;
  return from[Math.floor(Math.random() * from.length)];
}

function errFa(code?: string): string {
  if (code === "not-allowed" || code === "service-not-allowed") return "اجازهٔ میکروفن داده نشد. از تنظیمات مرورگر اجازه بده و دوباره امتحان کن.";
  if (code === "no-speech") return "صدایی نشنیدم. نزدیک‌تر به میکروفن و بلندتر بگو.";
  if (code === "audio-capture") return "میکروفن پیدا نشد. مطمئن شو میکروفن وصل است.";
  if (code === "network") return "موتور تشخیص گفتار به اینترنت نیاز دارد؛ اتصال را چک کن.";
  return "تشخیص گفتار انجام نشد. دوباره امتحان کن.";
}

export default function SpeakingClient({ PRACTICE_SENTENCES }: { PRACTICE_SENTENCES: PracticeSentence[] }) {
  const [band, setBand] = useState("short");
  const [current, setCurrent] = useState<PracticeSentence>(() => poolFor("short", PRACTICE_SENTENCES)[0]);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [result, setResult] = useState<DiffResult | null>(null);
  const [error, setError] = useState("");
  const [tries, setTries] = useState(0);

  const recRef = useRef<RecognitionLike | null>(null);
  const heardRef = useRef("");
  const errRef = useRef("");
  const bestRaw = useStoredValue("lf_speaking_best");
  const best = Number(bestRaw || 0);
  const supported = useClientValue(() => {
    const w = window as unknown as SpeechWindow;
    return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
  }, false);

  const poolSize = useMemo(() => poolFor(band, PRACTICE_SENTENCES).length, [band, PRACTICE_SENTENCES]);

  const reset = (next?: PracticeSentence) => {
    if (next) setCurrent(next);
    setTranscript("");
    setResult(null);
    setError("");
    heardRef.current = "";
    setTries(0);
  };

  const changeBand = (id: string) => {
    setBand(id);
    reset(pickNext(id, PRACTICE_SENTENCES, current.en));
  };

  const nextSentence = () => reset(pickNext(band, PRACTICE_SENTENCES, current.en));

  const evaluate = useCallback((text: string) => {
    const r = diffWords(current.en, text);
    setResult(r);
    setTries((t) => t + 1);
    if (r.pct >= 60) {
      addXP(r.pct >= 90 ? 5 : 3, "speaking");
      if (r.pct > best) writeStored("lf_speaking_best", String(r.pct));
    }
  }, [current.en, best]);

  const start = () => {
    const w = window as unknown as SpeechWindow;
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) {
      setError("مرورگر تو تشخیص گفتار را پشتیبانی نمی‌کند. با Chrome یا Edge امتحان کن؛ فعلاً می‌توانی جمله را گوش بدهی و بلند تکرار کنی.");
      return;
    }
    try {
      recRef.current?.abort();
      const rec = new SR();
      rec.lang = "en-US";
      rec.interimResults = true;
      rec.continuous = false;
      rec.maxAlternatives = 1;
      heardRef.current = "";
      errRef.current = "";
      rec.onresult = (e) => {
        let txt = "";
        for (let i = e.resultIndex; i < e.results.length; i++) txt += e.results[i][0].transcript;
        heardRef.current = txt;
        setTranscript(txt);
      };
      rec.onerror = (e) => {
        setListening(false);
        const msg = errFa(e.error);
        errRef.current = msg;
        setError(msg);
      };
      rec.onend = () => {
        setListening(false);
        const t = heardRef.current.trim();
        if (t) evaluate(t);
        else if (!errRef.current) setError("صدایی نشنیدم. دوباره بزن و بلندتر بگو.");
      };
      setTranscript("");
      setResult(null);
      setError("");
      rec.start();
      recRef.current = rec;
      setListening(true);
    } catch {
      setError("شروع تشخیص گفتار ممکن نشد. صفحه را دوباره باز کن و امتحان کن.");
    }
  };

  const stop = () => {
    try { recRef.current?.stop(); } catch {}
  };

  const slow = () => speak(current.en, undefined, { rate: 0.6 });

  const pct = result?.pct ?? 0;
  const scoreColor = pct >= 85 ? "bg-emerald-500" : pct >= 60 ? "bg-amber-500" : "bg-rose-500";
  const missedWords = (result?.tokens ?? []).filter((t) => t.status === "missing" || t.status === "wrong").map((t) => t.text).filter(Boolean).slice(0, 4);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🎤 تمرین گفتار و تلفظ</h1>
      <p className="text-center text-slate-500 text-sm mt-1">
        جمله را گوش بده، بعد بلند بگو؛ موتور تشخیص گفتار مرورگر کلمه‌به‌کلمه می‌سنجد و می‌گوید کدام واژه را درست نگفتی
        {best > 0 && <span className="font-black text-indigo-600"> • بهترین دقت تو: {faNum(best)}٪</span>}
      </p>

      <div className="mt-4 flex gap-2 justify-center flex-wrap text-sm font-black">
        {BANDS.map((b) => (
          <button
            key={b.id}
            onClick={() => changeBand(b.id)}
            className={`px-4 py-2 rounded-full border ${band === b.id ? "bg-indigo-600 text-white" : "bg-white"}`}
          >
            {b.label}
          </button>
        ))}
      </div>
      <div className="mt-1 text-center text-[11px] text-slate-400">{faNum(poolSize)} جمله در این دسته</div>

      <div className="mt-4 bg-white rounded-3xl border shadow p-5">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="text-[10px] font-black bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full">
            {LEVEL_FA[current.level] ?? "تمرین"} • {faNum(wordCount(current.en))} واژه
          </span>
          <div className="flex items-center gap-2 flex-wrap">
            <SpeakButtons text={current.en} usLabel="🇺🇸 گوش بده" gbLabel="🇬🇧 گوش بده" />
            <button onClick={slow} className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-600 text-xs font-black">🐢 آهسته</button>
          </div>
        </div>

        <div className="mt-4 text-center font-en text-2xl leading-relaxed font-black text-slate-800" dir="ltr" style={{ textAlign: "center" }}>
          {current.en}
        </div>
        <div className="mt-1 text-center text-[13px] text-slate-500">{current.fa}</div>
        <div className="mt-2 text-center text-[11px] text-slate-400">منبع: {current.source}</div>

        <div className="mt-5 flex flex-col items-center gap-2">
          <button
            onClick={listening ? stop : start}
            className={`w-full sm:w-auto px-8 py-4 rounded-2xl font-black text-white text-lg shadow-lg transition ${
              listening ? "bg-rose-500 animate-pulse" : "btn-magic"
            }`}
          >
            {listening ? "🎙️ در حال گوش دادن… (برای پایان بزن)" : "🎤 بزن و بگو"}
          </button>
          <div className="text-[11px] text-slate-400">
            {supported ? "میکروفن را نزدیک دهانت بگیر و شمرده و واضح بگو." : "مرورگر تو تشخیص گفتار ندارد؛ می‌توانی گوش بدهی و بلند تکرار کنی."}
          </div>
        </div>

        {transcript && (
          <div className="mt-4 rounded-2xl bg-slate-50 border p-3">
            <div className="text-[10px] font-black text-slate-400 mb-1">آنچه شنیده شد:</div>
            <div className="font-en text-[15px] font-black text-slate-700" dir="ltr" style={{ textAlign: "left" }}>{transcript}</div>
          </div>
        )}

        {error && (
          <div className="mt-3 rounded-2xl bg-amber-50 border border-amber-200 p-3 text-[12px] leading-6 text-amber-800">
            ⚠️ {error}
          </div>
        )}
      </div>

      {result && (
        <div className="mt-4 bg-white rounded-3xl border shadow p-5">
          <div className="flex items-center gap-4 flex-wrap">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center text-xl font-black text-white ${scoreColor}`}>
              {faNum(pct)}٪
            </div>
            <div className="flex-1 min-w-[200px]">
              <div className="font-black text-lg">
                {result.perfect
                  ? "🏆 بی‌نقص! کلمه‌به‌کلمه درست گفتی"
                  : pct >= 85
                    ? "🌟 عالی بود؛ فقط چند واژه را دقیق‌تر بگو"
                    : pct >= 60
                      ? "💪 قابل قبول است؛ واژه‌های قرمز را دوباره تمرین کن"
                      : "📚 این جمله را چند بار گوش بده و آهسته تکرار کن"}
              </div>
              <div className="text-[12px] text-slate-500 mt-1">
                {faNum(result.correct)} از {faNum(result.total)} واژه درست • تلاش {faNum(tries)}
                {result.extra > 0 && <> • {faNum(result.extra)} واژهٔ اضافه</>}
              </div>
            </div>
          </div>

          <div className="mt-4">
            <DiffTokens tokens={result.tokens} />
          </div>
          <div className="mt-2">
            <DiffLegend />
          </div>
          {missedWords.length > 0 && (
            <div className="mt-3 rounded-2xl bg-amber-50 border border-amber-200 p-3 text-[12px] leading-6 text-amber-800">
              🎯 واژه‌های هدف برای تمرین: {missedWords.join(" • ")}
            </div>
          )}

          <div className="mt-4 flex gap-2 flex-wrap">
            <button onClick={nextSentence} className="px-5 py-2.5 rounded-xl btn-magic text-white text-xs font-black">جملهٔ بعدی ➜</button>
            <button onClick={() => { setResult(null); setTranscript(""); setError(""); }} className="px-5 py-2.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-black">همین جمله را دوباره 🎤</button>
            <button onClick={slow} className="px-5 py-2.5 rounded-xl bg-white border text-xs font-black">🐢 گوش بده</button>
          </div>
        </div>
      )}

      <div className="mt-6 rounded-3xl bg-indigo-50 border border-indigo-100 p-5 text-[13px] leading-7">
        <div className="font-black mb-1">🗣️ چطور گفتار بهتری داشته باشیم؟</div>
        <ol className="list-decimal pr-5 space-y-1">
          <li><b>اول گوش، بعد حرف:</b> جمله را دو بار بشنو و آهنگش را در ذهن بساز، بعد میکروفن را بزن.</li>
          <li><b>آهسته شروع کن:</b> با دکمهٔ 🐢 هر جمله را آهسته گوش بده و همان ریتم را تکرار کن.</li>
          <li><b>روی واژه‌های قرمز تمرکز کن:</b> همان یک کلمه را سه بار جداگانه بگو، بعد کل جمله را.</li>
        </ol>
        <div className="mt-2 text-slate-500">
          تشخیص گفتار ممکن است لهجه‌های مختلف را کمی متفاوت بشنود؛ اگر واژه‌ای درست بود ولی قرمز شد، نگران نباش و واضح‌تر تکرار کن.
        </div>
      </div>

      <div className="mt-6 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/dictation" className="px-6 py-3 rounded-2xl bg-white border font-black">🎧 تمرین دیکته</Link>
        <Link href="/pronunciation" className="px-6 py-3 rounded-2xl bg-white border font-black">🔊 جدول تلفظ</Link>
        <Link href="/minimal-pairs" className="px-6 py-3 rounded-2xl bg-white border font-black">🎧 جفت‌های مشابه</Link>
        <Link href="/tutor" className="px-6 py-3 rounded-2xl bg-white border font-black">از معلم بپرس 🦉</Link>
      </div>
    </div>
  );
}
