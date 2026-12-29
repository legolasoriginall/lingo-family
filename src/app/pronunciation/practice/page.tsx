"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const TARGETS = [
  "hello", "thank you", "good morning", "my name is", "apple", "book", "cat",
  "dog", "water", "friend", "family", "school", "teacher", "please", "sorry",
];

type SR = any;

export default function PronunciationPractice() {
  const [supported, setSupported] = useState<boolean | null>(null);
  const [target, setTarget] = useState(TARGETS[0]);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [result, setResult] = useState<null | "good" | "try">(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const w = window as any;
    const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
    // تشخیص پشتیبانی مرورگر فقط سمت کلاینت ممکن است؛ انتقال به رندر ناهم‌خوانی hydration می‌دهد.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSupported(!!Ctor);
  }, []);

  const normalize = (s: string) => s.toLowerCase().replace(/[.,!?]/g, "").trim();

  const start = () => {
    const w = window as any;
    const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Ctor) { setError("مرورگر شما از تشخیص گفتار پشتیبانی نمی‌کند."); return; }
    const rec: SR = new Ctor();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    setListening(true);
    setTranscript("");
    setResult(null);
    setError("");
    rec.onresult = (e: any) => {
      const t = e.results?.[0]?.[0]?.transcript ?? "";
      setTranscript(t);
      setResult(normalize(t) === normalize(target) ? "good" : "try");
    };
    rec.onerror = (e: any) => { setError(e.error || "خطا"); };
    rec.onend = () => setListening(false);
    try { rec.start(); } catch { setListening(false); }
  };

  const next = () => {
    const i = TARGETS.indexOf(target);
    setTarget(TARGETS[(i + 1) % TARGETS.length]);
    setTranscript("");
    setResult(null);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🎙️ تمرین تلفظ با صدا</h1>
      <p className="text-center text-slate-500 text-sm mt-1 leading-6">
        کلمه را بلند بخوان؛ مرورگر گفتارت را می‌شنود و با هدف مقایسه می‌کند.
      </p>

      {supported === false && (
        <div className="mt-6 rounded-3xl bg-amber-50 border border-amber-200 p-6 text-center">
          <div className="text-4xl">⚠️</div>
          <div className="font-black mt-2">مرورگر شما از تشخیص گفتار پشتیبانی نمی‌کند.</div>
          <div className="text-sm text-slate-600 mt-1">از Chrome یا Edge استفاده کن.</div>
        </div>
      )}

      {supported !== false && (
        <>
          <div className="mt-8 rounded-3xl btn-magic text-white p-8 text-center">
            <div className="text-[11px] font-bold text-white/75">هدف</div>
            <div className="font-en font-black text-4xl mt-1" dir="ltr">{target}</div>
          </div>

          <div className="mt-6 flex gap-3 justify-center flex-wrap">
            <button
              type="button"
              onClick={start}
              disabled={listening}
              className={`px-6 py-3 rounded-2xl font-black text-sm ${listening ? "bg-rose-500 text-white animate-pulse" : "btn-magic text-white"}`}
            >
              {listening ? "🎙️ در حال گوش دادن..." : "🎙️ شروع ضبط"}
            </button>
            <button type="button" onClick={next} className="px-6 py-3 rounded-2xl bg-white border font-black text-sm">
              کلمهٔ بعدی ⏭️
            </button>
          </div>

          {transcript && (
            <div className="mt-6 rounded-2xl bg-white border shadow p-4 text-center">
              <div className="text-[11px] font-black text-slate-500">شنیده شد</div>
              <div className="font-en font-bold text-lg mt-1" dir="ltr">{transcript}</div>
              {result === "good" && <div className="mt-2 text-emerald-700 font-black">✅ عالی! درست گفتی.</div>}
              {result === "try" && <div className="mt-2 text-rose-600 font-black">🔁 دوباره تلاش کن.</div>}
            </div>
          )}

          {error && <div className="mt-4 text-center text-rose-600 font-black text-sm">{error}</div>}
        </>
      )}

      <div className="mt-8 text-center">
        <Link href="/pronunciation" className="px-6 py-3 rounded-2xl bg-white border font-black">🔊 تلفظ کامل</Link>
      </div>
    </div>
  );
}
