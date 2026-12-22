"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { speak, addXP, markUnitDone } from "@/lib/client";
import { pronunciationScore } from "@/lib/advanced";
import { SEED_BOOKS } from "@/lib/family-data";
import { ShareButton } from "@/components/extras";
import { buildVocabQuiz, type AutoQ } from "@/lib/auto-practice";
import { fastReady, isFast, wfScore } from "@/lib/fast-engine";

type V = { id: number; wordEn: string; fa: string; phonetic: string; exampleEn: string; exampleFa: string; emoji: string; pos: string };
type Q = { id: number; kind: string; qEn: string; qFa: string; options: string[]; answer: number; explainFa: string };

export default function LearnPage({ params }: { params: Promise<{ unitId: string }> }) {
  const [unitId, setUnitId] = useState("");
  const [data, setData] = useState<{ unit: Record<string, unknown>; book: Record<string, unknown> | null; vocab: V[]; questions: Q[] } | null>(null);
  const [loadErr, setLoadErr] = useState("");
  const [retry, setRetry] = useState(0);
  const [missed, setMissed] = useState<Q[]>([]);
  const [tab, setTab] = useState<"vocab" | "story" | "grammar" | "quiz" | "speak" | "extra">("vocab");
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [showFa, setShowFa] = useState(true);
  const [taught, setTaught] = useState<string[]>([]);
  const [teachBonus, setTeachBonus] = useState(false);
  const [flashI, setFlashI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState<number[]>([]);
  const [recording, setRecording] = useState(false);
  const [heard, setHeard] = useState("");
  const [pron, setPron] = useState<{ pct: number; tip: string } | null>(null);
  const [slow, setSlow] = useState(false);
  const [fast, setFast] = useState(false);
  useEffect(() => { fastReady().then(() => setFast(isFast())); }, []);

  useEffect(() => { params.then((p) => setUnitId(p.unitId)).catch(() => setLoadErr("retry")); }, [params]);
  useEffect(() => {
    if (!unitId) return;
    setLoadErr("");
    setData(null);
    let alive = true;
    const timer = setTimeout(() => { if (alive && !loadErr) setLoadErr("timeout"); }, 12000);
    fetch(`/api/unit/${unitId}`)
      .then((r) => r.json().then((j) => ({ ok: r.ok, j })))
      .then(({ ok, j }) => {
        if (!alive) return;
        clearTimeout(timer);
        if (!ok || !j || (j as { error?: string }).error || !(j as { unit?: unknown }).unit) {
          setLoadErr("notfound");
          return;
        }
        setData(j as { unit: Record<string, unknown>; book: Record<string, unknown> | null; vocab: V[]; questions: Q[] });
      })
      .catch(() => { if (alive) { clearTimeout(timer); setLoadErr("network"); } });
    try {
      setTaught(JSON.parse(localStorage.getItem(`lf_teach_${unitId}`) || "[]"));
      setTeachBonus(localStorage.getItem(`lf_teachbonus_${unitId}`) === "1");
      setMissed(JSON.parse(localStorage.getItem(`lf_miss_${unitId}`) || "[]"));
    } catch { setTaught([]); setMissed([]); }
    setQi(0); setPicked(null); setScore(0); setFinished(false);
    setFlashI(0); setFlipped(false); setKnown([]); setHeard(""); setPron(null); setRecording(false);
    return () => { alive = false; clearTimeout(timer); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unitId, retry]);

  const TEACH_ORDER = ["vocab", "story", "grammar", "extra", "quiz", "speak"] as const;
  const TEACH_LABEL: Record<string, string> = { vocab: "🔤 واژه", story: "📖 داستان", grammar: "🧠 گرامر", extra: "📝 تکمیلی", quiz: "📝 آزمون", speak: "🎤 مکالمه" };
  const touchTaught = (t: string) => {
    setTaught((prev) => {
      if (prev.includes(t)) return prev;
      const nx = [...prev, t];
      try {
        localStorage.setItem(`lf_teach_${unitId}`, JSON.stringify(nx));
        if (nx.length >= TEACH_ORDER.length && localStorage.getItem(`lf_teachbonus_${unitId}`) !== "1") {
          localStorage.setItem(`lf_teachbonus_${unitId}`, "1");
          setTeachBonus(true);
          addXP(20);
        }
      } catch {}
      return nx;
    });
  };
  useEffect(() => { if (tab) touchTaught(tab); }, [tab]);
  const goTeach = (t: (typeof TEACH_ORDER)[number]) => { touchTaught(t); setTab(t); };
  const nextTeach = () => {
    const idx = TEACH_ORDER.indexOf(tab as (typeof TEACH_ORDER)[number]);
    const nx = TEACH_ORDER[Math.min(idx + 1, TEACH_ORDER.length - 1)];
    goTeach(nx);
  };

  if (!data) {
    if (loadErr) {
      return (
        <div className="max-w-md mx-auto p-10 text-center">
          <div className="bg-white rounded-[2rem] p-8 border shadow anim-pop">
            <div className="text-6xl">🦊💭</div>
            <h1 className="mt-3 font-black text-xl">درس باز نشد!</h1>
            <p className="mt-2 text-sm text-slate-500 leading-7">
              {loadErr === "notfound" ? "این درس پیدا نشد. شاید لینک قدیمی است." : "اینترنتت را چک کن و دوباره تلاش کن. اگر درست نشد، برگرد به کتاب و دوباره وارد شو."}
            </p>
            <div className="mt-4 flex gap-2 justify-center flex-wrap">
              <button onClick={() => { setLoadErr(""); setRetry((r) => r + 1); }} className="px-6 py-2.5 rounded-2xl btn-magic text-white font-black text-sm">🔁 تلاش دوباره</button>
              <Link href="/books" className="px-6 py-2.5 rounded-2xl bg-slate-100 font-black text-sm">📚 کتابخانه</Link>
            </div>
          </div>
        </div>
      );
    }
    return <div className="max-w-4xl mx-auto p-10 text-center"><div className="text-5xl anim-wiggle">🦊</div><div className="mt-3 font-black">در حال آماده‌سازی درس...</div><div className="mt-2 text-xs text-slate-400 font-bold">واژه‌ها • داستان مصور • گرامر • آزمون</div></div>;
  }
  const u = data.unit as { titleFa: string; titleEn: string; themeFa: string; storyTitleEn: string; storyTitleFa: string; storyEn: string; storyFa: string; storyImage: string; grammarTitleEn: string; grammarTitleFa: string; grammarExplainFa: string; grammarExamples: { en: string; fa: string }[]; keyPhrases: { en: string; fa: string }[] };
  const book = data.book as { titleFa: string; slug: string; color: string } | null;
  const vocab = data.vocab;
  const questions = data.questions;

  const answer = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    if (idx === questions[qi].answer) {
      setScore((s) => s + 1); addXP(10);
      setMissed((prev) => {
        const nx = prev.filter((m) => m.qEn !== questions[qi].qEn);
        try { localStorage.setItem(`lf_miss_${unitId}`, JSON.stringify(nx)); } catch {}
        return nx;
      });
    } else {
      const bad = questions[qi];
      setMissed((prev) => {
        if (prev.some((m) => m.qEn === bad.qEn)) return prev;
        const nx = [...prev, bad];
        try { localStorage.setItem(`lf_miss_${unitId}`, JSON.stringify(nx)); } catch {}
        return nx;
      });
    }
  };
  const nextQ = () => {
    if (qi + 1 >= questions.length) {
      setFinished(true);
      const sc = score;
      markUnitDone(Number(unitId), sc, questions.length);
      // also record under the stable seed id so progress + tutor see it in every mode
      try {
        const lv = (data.book as unknown as { level?: number } | null)?.level;
        const ps = (data.unit as unknown as { position?: number }).position;
        if (lv != null && ps != null) {
          const seedId = lv * 100 + ps;
          if (seedId !== Number(unitId)) markUnitDone(seedId, sc, questions.length);
        }
      } catch {}
      addXP(30);
      fetch("/api/activity", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ activity: "quiz", xp: 30, unitId: Number(unitId), score: sc, total: questions.length }) }).catch(() => {});
    } else { setQi((i) => i + 1); setPicked(null); }
  };

  const slowSpeak = (t: string, lang = "en-US") => {
    try {
      const s = window.speechSynthesis; s.cancel();
      const u = new SpeechSynthesisUtterance(t); u.lang = lang; u.rate = slow ? 1 : 0.55; u.pitch = 1.05; s.speak(u);
    } catch {}
  };

  const startListen = () => {
    const SR = (window as unknown as { webkitSpeechRecognition?: new () => { lang: string; onresult: (e: { results: { transcript: string }[][] }) => void; onend: () => void; start: () => void }; SpeechRecognition?: new () => { lang: string; onresult: (e: { results: { transcript: string }[][] }) => void; onend: () => void; start: () => void } }).webkitSpeechRecognition || (window as unknown as { SpeechRecognition?: new () => { lang: string; onresult: (e: { results: { transcript: string }[][] }) => void; onend: () => void; start: () => void } }).SpeechRecognition;
    if (!SR) { alert("مرورگرت از تشخیص صدا پشتیبانی نمی‌کند؛ از کروم استفاده کن 🎤"); return; }
    const rec = new SR(); rec.lang = "en-US";
    setRecording(true); setPron(null);
    rec.onresult = (e) => {
      const txt = e.results[0][0].transcript;
      setHeard(txt); setRecording(false);
      try {
        const target = (u.storyEn.split(".")[0] + ".").trim();
        const w = wfScore(target, txt);
        const sc = w == null
          ? pronunciationScore(target, txt)
          : {
              pct: w,
              tip: w >= 90 ? "فوق‌العاده! تلفظت مثل native شد 🌟" : w >= 70 ? "خیلی خوب! فقط کمی واضح‌تر بگو 💪" : "اشکالی ندارد! اول گوش بده، بعد شمرده بگو 👂",
            };
        setPron(sc);
        addXP(sc.pct >= 90 ? 25 : sc.pct >= 70 ? 15 : 5);
      } catch { addXP(10); }
    };
    rec.onend = () => setRecording(false);
    try { rec.start(); } catch {}
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (tab !== "quiz" || finished) return;
      const n = ["1", "2", "3", "4"].indexOf(e.key);
      if (n >= 0 && n < questions.length) answer(n);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const nid = Number(unitId);
  const isSeedMode = nid >= 100;
  const prevId = isSeedMode ? undefined : nid > 1 ? nid - 1 : undefined;
  const nextId = isSeedMode ? undefined : nid < 36 ? nid + 1 : undefined;
  const seedNav = (() => {
    if (!isSeedMode || !data) return null;
    const b = (data.book as { slug?: string } | null);
    const slug = b?.slug;
    const sb = SEED_BOOKS.find((x) => x.slug === slug);
    if (!sb) return null;
    const pos = (data.unit as unknown as { position?: number }).position ?? 1;
    return {
      prev: pos > 1 ? sb.level * 100 + (pos - 1) : undefined,
      next: pos < sb.units.length ? sb.level * 100 + (pos + 1) : undefined,
      bookSlug: sb.slug,
    };
  })();

  const tabs = [["vocab", "🔤 واژگان"], ["story", "📖 داستان مصور"], ["grammar", "🧠 گرامر"], ["quiz", "📝 آزمون"], ["extra", "📝 تکمیلی"], ["speak", "🎤 مکالمه"]] as const;

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <Link href={book ? `/books/${book.slug}` : "/books"} className="text-xs font-bold text-indigo-600">← بازگشت به کتاب {book?.titleFa}</Link>
          <h1 className="text-2xl md:text-3xl font-black mt-1">{u.titleFa} <span className="font-en text-base text-slate-400">{u.titleEn}</span></h1>
          <div className="text-xs font-bold text-slate-500 mt-1">🎯 موضوع: {u.themeFa} • {vocab.length} واژه • {questions.length} تست</div>
        </div>
        <div className="flex gap-2 text-xs font-black flex-wrap no-print">
          <button onClick={() => setShowFa(!showFa)} className="px-4 py-2 rounded-full bg-white border shadow">{showFa ? "🙈 مخفی کردن ترجمه" : "🐵 نمایش ترجمه"}</button>
          <button onClick={() => setSlow((s) => !s)} className="px-4 py-2 rounded-full bg-white border shadow">{slow ? "⚡ سرعت عادی" : "🐢 پخش شمرده"}</button>
          <button onClick={() => slowSpeak(u.storyEn)} className="px-4 py-2 rounded-full btn-magic text-white">🔊 پخش کل داستان</button>
          <button onClick={() => window.print()} className="px-4 py-2 rounded-full bg-white border shadow">🖨️ کاربرگ</button>
          {fast && <span className="px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200">⚡ پرسرعت</span>}
        </div>
      </div>
      <div className="mt-3 flex gap-2 text-xs font-black">
        {(seedNav?.prev ?? prevId) && <Link href={`/learn/${seedNav?.prev ?? prevId}`} className="px-4 py-2 rounded-full bg-white border shadow">→ درس قبلی</Link>}
        {(seedNav?.next ?? nextId) && <Link href={`/learn/${seedNav?.next ?? nextId}`} className="px-4 py-2 rounded-full bg-white border shadow">درس بعدی ←</Link>}
        {book && <Link href={`/books/${book.slug}`} className="px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700">🗺️ نقشه کتاب</Link>}
      </div>

      <div className="mt-4 rounded-3xl bg-white border shadow p-3 no-print">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="font-black text-sm">🗺️ مسیر تدریس استاد هوهو {teachBonus || taught.length >= TEACH_ORDER.length ? "🏆 کامل شد! +۲۰ XP" : `(${taught.length} از ${TEACH_ORDER.length})`}</div>
          {(() => { const idx = TEACH_ORDER.indexOf(tab as (typeof TEACH_ORDER)[number]); const last = idx >= TEACH_ORDER.length - 1; return !last ? <button onClick={nextTeach} className="px-4 py-1.5 rounded-xl btn-magic text-white text-xs font-black">قدم بعد: {TEACH_LABEL[TEACH_ORDER[idx + 1]]} ←</button> : <span className="text-xs font-black text-emerald-600">🎉 رسیدی به آخر مسیر!</span>; })()}
        </div>
        <div className="mt-2 flex gap-1.5 overflow-x-auto scrollbar-cute">
          {TEACH_ORDER.map((k) => (
            <button key={k} onClick={() => goTeach(k)} className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-[11px] font-black border ${taught.includes(k) ? "bg-emerald-100 border-emerald-300 text-emerald-800" : tab === k ? "bg-indigo-600 text-white border-transparent" : "bg-slate-50"}`}>
              {taught.includes(k) ? "✅" : `${TEACH_ORDER.indexOf(k) + 1}.`} {TEACH_LABEL[k]}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-3 flex gap-2 overflow-x-auto scrollbar-cute pb-1">
        {tabs.map(([k, label]) => (
          <button key={k} onClick={() => setTab(k)} className={`whitespace-nowrap px-5 py-2.5 rounded-2xl font-black text-sm border ${tab === k ? "btn-magic text-white border-transparent" : "bg-white hover:bg-indigo-50"}`}>{label}</button>
        ))}
      </div>

      {tab === "vocab" && (
        <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {vocab.map((v) => (
            <div key={v.id} className="bg-white rounded-3xl p-5 border shadow card-hover text-center">
              <div className="text-5xl">{v.emoji}</div>
              <div className="mt-2 font-en font-black text-xl text-indigo-700">{v.wordEn}</div>
              <div className="font-en text-[11px] text-slate-400">{v.phonetic} • {v.pos}</div>
              <div className="mt-1 font-black text-lg">{showFa ? v.fa : "؟؟؟"}</div>
              <div className="mt-2 text-[12px] text-slate-500 leading-6 bg-slate-50 rounded-2xl p-2">
                <span className="font-en">“{v.exampleEn}”</span>
                {showFa && <><br />{v.exampleFa}</>}
              </div>
              <div className="mt-3 flex gap-2 justify-center">
                <button onClick={() => speak(v.wordEn, "en-US")} className="px-3 py-1.5 rounded-xl bg-blue-50 text-xs font-black">🇺🇸 تلفظ</button>
                <button onClick={() => speak(v.wordEn, "en-GB")} className="px-3 py-1.5 rounded-xl bg-emerald-50 text-xs font-black">🇬🇧 بریتیش</button>
                <button onClick={() => speak(v.exampleEn)} className="px-3 py-1.5 rounded-xl bg-amber-50 text-xs font-black">🔊 مثال</button>
              </div>
            </div>
          ))}
          <div className="sm:col-span-2 lg:col-span-4 rounded-3xl bg-gradient-to-l from-indigo-600 to-fuchsia-600 text-white p-5 flex items-center justify-between flex-wrap gap-3">
            <div className="font-black">همه را حفظ شدی؟ برو سراغ داستان! 👇</div>
            <button onClick={() => setTab("story")} className="px-6 py-2.5 rounded-2xl bg-white text-indigo-700 font-black">خواندن داستان 📖</button>
          </div>
        </div>
      )}

      {tab === "story" && (
        <div className="mt-5 grid lg:grid-cols-2 gap-5">
          <div className="rounded-3xl overflow-hidden shadow border bg-white">
            <img src={u.storyImage as string} alt={u.storyTitleFa} className="w-full h-64 object-cover" />
            <div className="p-6 story-paper prose-story">
              <h3 className="font-black text-xl">{u.storyTitleFa} <span className="font-en text-sm text-slate-400">• {u.storyTitleEn}</span></h3>
              <p className="mt-3 font-en text-[15px] leading-8 text-slate-800" dir="ltr" style={{ textAlign: "left" }}>{u.storyEn}</p>
              {showFa && <p className="mt-3 text-[14px] leading-8 text-slate-600 border-t border-amber-200 pt-3">{u.storyFa}</p>}
              <button onClick={() => speak(u.storyEn)} className="mt-3 px-5 py-2 rounded-2xl btn-magic text-white text-sm font-black">🔊 گوش بده و تکرار کن</button>
            </div>
          </div>
          <div className="space-y-4">
            <div className="bg-white rounded-3xl p-6 border shadow">
              <div className="font-black">💬 عبارت‌های کلیدی داستان</div>
              <div className="mt-3 space-y-2">
                {(u.keyPhrases || []).map((p, i) => (
                  <div key={i} className="flex items-center justify-between bg-indigo-50/60 rounded-2xl px-4 py-2.5">
                    <div><div className="font-en font-bold text-sm" dir="ltr">{p.en}</div>{showFa && <div className="text-xs text-slate-500">{p.fa}</div>}</div>
                    <button onClick={() => speak(p.en)} className="text-xl">🔊</button>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-3xl p-6 border shadow">
              <div className="font-black">🎭 تمرین شدویینگ (سایه‌خوانی)</div>
              <ol className="mt-2 text-[13px] leading-7 text-slate-600 list-decimal pr-5">
                <li>اول فقط گوش بده و به تصویر نگاه کن 👂</li>
                <li>جمله‌به‌جمله pause کن و با صدای بلند تکرار کن 🗣️</li>
                <li>سعی کن با همان آهنگ و سرعت بخوانی 🎵</li>
                <li>در بخش «مکالمه» صدایت را ضبط و مقایسه کن 🎤</li>
              </ol>
              <button onClick={() => setTab("speak")} className="mt-3 px-5 py-2 rounded-2xl bg-emerald-500 text-white text-sm font-black">رفتن به تمرین مکالمه 🎤</button>
            </div>
          </div>
        </div>
      )}

      {tab === "story" && <SentenceTrainer storyEn={u.storyEn} storyFa={u.storyFa} slow={slow} />}

      {tab === "grammar" && (
        <div className="mt-5 grid lg:grid-cols-[1fr_380px] gap-5">
          <div className="bg-white rounded-3xl p-6 md:p-8 border shadow">
            <div className="text-xs font-black text-fuchsia-600 bg-fuchsia-50 inline-block px-3 py-1 rounded-full">✏️ گرامر این درس</div>
            <h3 className="mt-2 font-black text-xl">{u.grammarTitleFa} <span className="font-en text-sm text-slate-400">{u.grammarTitleEn}</span></h3>
            <p className="mt-3 text-[14px] leading-8 text-slate-600">{u.grammarExplainFa}</p>
            <div className="mt-4 space-y-2">
              {(u.grammarExamples || []).map((g, i) => (
                <div key={i} className="rounded-2xl border p-3 flex items-center justify-between gap-2">
                  <div><div className="font-en font-bold" dir="ltr" style={{ textAlign: "left" }}>{g.en}</div><div className="text-xs text-slate-500">{g.fa}</div></div>
                  <button onClick={() => speak(g.en)} className="text-xl shrink-0">🔊</button>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-slate-900 text-white rounded-3xl p-6">
            <div className="font-black">🧪 خودت بساز!</div>
            <p className="text-xs text-slate-400 mt-1">با الگوی درس ۳ جمله بساز و بلند بخوان؛ هر جمله ۵ XP!</p>
            <ConstructBox onDone={() => addXP(15)} />
          </div>
        </div>
      )}

      {tab === "quiz" && (
        <div className="mt-5 max-w-3xl mx-auto">
          {!finished ? (
            <div className="bg-white rounded-3xl p-6 md:p-8 border shadow">
              <div className="flex items-center justify-between text-xs font-black">
                <span>سوال {qi + 1} از {questions.length}</span>
                <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full">⭐ {score} درست</span>
              </div>
              <div className="mt-2 h-2.5 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-l from-indigo-500 to-fuchsia-500 transition-all" style={{ width: `${((qi + 1) / questions.length) * 100}%` }} /></div>
              <div className="mt-4 text-[11px] font-black inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700">{questions[qi].kind} • {questions[qi].qFa}</div>
              <div className="mt-2 font-en font-black text-lg" dir="ltr" style={{ textAlign: "left" }}>{questions[qi].qEn}</div>
              <div className="flex gap-2 mt-2"><button onClick={() => speak(questions[qi].qEn)} className="text-xs font-black px-3 py-1.5 rounded-xl bg-amber-50">🔊 خواندن سوال</button></div>
              <div className="mt-4 grid gap-2">
                {questions[qi].options.map((op, idx) => {
                  const isAns = picked !== null && idx === questions[qi].answer;
                  const isWrong = picked === idx && idx !== questions[qi].answer;
                  return (
                    <button key={idx} onClick={() => answer(idx)} className={`text-right px-4 py-3 rounded-2xl border-2 font-bold text-sm transition ${isAns ? "border-emerald-400 bg-emerald-50" : isWrong ? "border-rose-400 bg-rose-50" : "border-slate-100 hover:border-indigo-300 bg-slate-50/50"}`}>
                      <span className="inline-grid place-items-center w-7 h-7 rounded-xl bg-white border text-xs font-black ml-2">{["الف", "ب", "ج", "د"][idx]}</span> {op} {isAns && "✅"} {isWrong && "❌"}
                    </button>
                  );
                })}
              </div>
              {picked !== null && <div className="mt-3 text-[13px] bg-amber-50 border border-amber-200 rounded-2xl p-3">💡 {questions[qi].explainFa}</div>}
              <button disabled={picked === null} onClick={nextQ} className="mt-4 w-full py-3 rounded-2xl btn-magic text-white font-black disabled:opacity-40">{qi + 1 >= questions.length ? "دیدن نتیجه 🏁" : "سوال بعد ←"}</button>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 border shadow text-center anim-pop">
              <div className="text-6xl">{score >= questions.length * 0.8 ? "🏆" : score >= questions.length * 0.5 ? "🎉" : "💪"}</div>
              <h3 className="mt-3 font-black text-2xl">نمره‌ات: {score} از {questions.length}</h3>
              <p className="text-sm text-slate-500 mt-1">{score >= questions.length * 0.8 ? "فوق‌العاده! درس بعد را باز کن 🚀" : score >= questions.length * 0.5 ? "خوب پیش می‌روی! یک بار دیگر داستان را بخوان 📖" : "اشکالی ندارد! اول فلش‌کارت‌ها را مرور کن 🃏"}</p>
              <div className="mt-4 flex justify-center gap-2 flex-wrap items-center">
                <button onClick={() => { setQi(0); setScore(0); setPicked(null); setFinished(false); setMissed([]); try { localStorage.removeItem(`lf_miss_${unitId}`); } catch {} }} className="px-6 py-2.5 rounded-2xl bg-slate-100 font-black text-sm">🔁 تلاش دوباره</button>
                <button onClick={() => setTab("vocab")} className="px-6 py-2.5 rounded-2xl bg-indigo-100 text-indigo-700 font-black text-sm">مرور واژه‌ها 🔤</button>
                {book && <Link href={`/books/${book.slug}`} className="px-6 py-2.5 rounded-2xl btn-magic text-white font-black text-sm">درس بعد ←</Link>}
                <ShareButton text={`🦊 نمره من در «${u.titleFa}»: ${score} از ${questions.length} 🏆 تو هم بیا بازی کن!`} />
              </div>
              <p className="text-[11px] text-slate-400 font-bold mt-3">💡 با کلیدهای ۱ تا ۴ هم می‌توانی جواب بدهی ⌨️</p>
              {missed.length > 0 && (
                <div className="mt-5 text-right bg-rose-50/60 border border-rose-200 rounded-3xl p-5">
                  <div className="font-black">🎯 جعبه اشتباه‌های من ({missed.length}) — این‌ها را یک بار دیگر بخوان:</div>
                  <div className="mt-3 space-y-2">
                    {missed.map((m, i) => (
                      <div key={i} className="bg-white rounded-2xl p-3 border text-sm">
                        <div className="font-bold">{m.qFa}</div>
                        <div className="font-en text-[13px] text-slate-500" dir="ltr" style={{ textAlign: "left" }}>{m.qEn}</div>
                        <div className="mt-1 text-emerald-700 font-black text-[13px]">✅ جواب درست: {m.options[m.answer]}</div>
                        <div className="text-[12px] text-slate-500 mt-0.5">💡 {m.explainFa}</div>
                      </div>
                    ))}
                  </div>
                  <button onClick={() => { setMissed([]); try { localStorage.removeItem(`lf_miss_${unitId}`); } catch {} setQi(0); setScore(0); setPicked(null); setFinished(false); addXP(5); }} className="mt-3 px-5 py-2 rounded-2xl bg-rose-500 text-white text-sm font-black">🧹 پاک و تلاش دوباره</button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {tab === "extra" && (<div className="mt-5 max-w-3xl mx-auto"><ExtraQuiz key={unitId} vocab={vocab} unitTitle={u.titleFa} /></div>)}

      {tab === "speak" && (
        <div className="mt-5 grid md:grid-cols-2 gap-5">
          <div className="bg-white rounded-3xl p-6 border shadow">
            <div className="font-black">🃏 فلش مرور سریع</div>
            {vocab.length > 0 && (
              <div className={`flip mt-3 ${flipped ? "flipped" : ""}`} onClick={() => setFlipped(!flipped)}>
                <div className="flip-inner relative h-56">
                  <div className="flip-face absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white grid place-items-center cursor-pointer">
                    <div className="text-center"><div className="text-6xl">{vocab[flashI % vocab.length].emoji}</div><div className="font-en font-black text-3xl mt-2">{vocab[flashI % vocab.length].wordEn}</div><div className="text-xs mt-1 text-white/70">بزن تا برگردد 👆</div></div>
                  </div>
                  <div className="flip-face flip-back absolute inset-0 rounded-3xl bg-amber-100 border-2 border-amber-300 grid place-items-center cursor-pointer">
                    <div className="text-center"><div className="font-black text-3xl">{vocab[flashI % vocab.length].fa}</div><div className="font-en text-sm mt-1" dir="ltr">{vocab[flashI % vocab.length].exampleEn}</div></div>
                  </div>
                </div>
              </div>
            )}
            <div className="mt-3 flex gap-2">
              <button onClick={() => { setKnown([...known, flashI]); setFlashI((i) => i + 1); setFlipped(false); addXP(5); }} className="flex-1 py-2.5 rounded-2xl bg-emerald-500 text-white font-black text-sm">بلدم ✅ (+۵)</button>
              <button onClick={() => { setFlashI((i) => i + 1); setFlipped(false); }} className="flex-1 py-2.5 rounded-2xl bg-slate-100 font-black text-sm">هنوز نه 🔁</button>
            </div>
            <div className="mt-2 text-xs font-bold text-slate-500">یاد گرفته‌ای: {known.length} از {vocab.length}</div>
          </div>
          <div className="bg-white rounded-3xl p-6 border shadow">
            <div className="font-black">🎤 ضبط و مقایسه تلفظ <span className="text-[10px] text-slate-400 font-bold">(کلید ۱ تا ۴ در آزمون جواب می‌دهد ⌨️)</span></div>
            <p className="text-xs text-slate-500 mt-1">جمله داستان را بخوان و ضبط کن؛ نمره تلفظت را بگیر:</p>
            <div className="mt-3 bg-slate-50 rounded-2xl p-3 font-en text-sm" dir="ltr" style={{ textAlign: "left" }}>“{u.storyEn.split(".")[0]}.”</div>
            <div className="mt-3 flex gap-2">
              <button onClick={() => speak(u.storyEn.split(".")[0] + ".")} className="px-4 py-2 rounded-2xl bg-indigo-100 text-indigo-700 text-sm font-black">🔊 گوش بده</button>
              <button onClick={startListen} className={`px-4 py-2 rounded-2xl text-sm font-black ${recording ? "bg-rose-500 text-white animate-pulse" : "bg-rose-100 text-rose-700"}`}>{recording ? "🎙️ در حال گوش دادن..." : "🎙️ ضبط صدای من"}</button>
            </div>
            {heard && (
              <div className="mt-3 text-sm bg-emerald-50 border border-emerald-200 rounded-2xl p-3">
                شنیدم: <b className="font-en" dir="ltr">{heard}</b>
                {pron && (
                  <div className="mt-2">
                    <div className="flex items-center gap-2">
                      <div className="font-en font-black text-2xl text-emerald-600">{pron.pct}٪</div>
                      <div className="flex-1 h-2.5 bg-white rounded-full overflow-hidden"><div className="h-full bg-gradient-to-l from-emerald-400 to-teal-500" style={{ width: `${pron.pct}%` }} /></div>
                      <div className="text-lg">{pron.pct >= 90 ? "🌟" : pron.pct >= 70 ? "💪" : "👂"}</div>
                    </div>
                    <div className="text-xs mt-1">🎯 {pron.tip}</div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function ExtraQuiz({ vocab, unitTitle }: { vocab: V[]; unitTitle: string }) {
  const [qs] = useState<AutoQ[]>(() => buildVocabQuiz(vocab.map((v) => ({ wordEn: v.wordEn, fa: v.fa, exampleEn: v.exampleEn }))));
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [fin, setFin] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (fin) return;
      const n = ["1", "2", "3", "4"].indexOf(e.key);
      if (n >= 0 && picked === null) {
        setPicked(n);
        if (n === qs[qi].answer) { setScore((s) => s + 1); addXP(5); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  if (!qs.length) return null;
  if (fin) return (
    <div className="bg-white rounded-3xl p-8 border shadow text-center anim-pop">
      <div className="text-6xl">📝</div>
      <h3 className="mt-2 font-black text-2xl">تکمیلی: {score} از {qs.length}</h3>
      <p className="text-sm text-slate-500 mt-1">{score >= qs.length * 0.8 ? "واژه‌ها ملکه ذهنته! 👑" : "چند واژه را در فلش‌کارت مرور کن 🃏"}</p>
      <div className="mt-4 flex justify-center gap-2 flex-wrap items-center">
        <button onClick={() => { setQi(0); setScore(0); setPicked(null); setFin(false); }} className="px-6 py-2.5 rounded-2xl bg-slate-100 font-black text-sm">🔁 دوباره</button>
        <ShareButton text={`📝 آزمون تکمیلی «${unitTitle}»: ${score} از ${qs.length} 🦊`} />
      </div>
    </div>
  );
  const q = qs[qi];
  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 border shadow">
      <div className="flex items-center justify-between text-xs font-black"><span>تکمیلی {qi + 1} از {qs.length} (خودکار از واژه‌های همین درس ✨)</span><span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full">⭐ {score}</span></div>
      <div className="mt-2 h-2.5 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-l from-amber-400 to-orange-500 transition-all" style={{ width: `${((qi + 1) / qs.length) * 100}%` }} /></div>
      <div className="mt-3 font-black">{q.qFa}</div>
      <div className="mt-1 font-en font-bold" dir="ltr" style={{ textAlign: "left" }}>{q.qEn}</div>
      <div className="mt-4 grid gap-2">
        {q.options.map((op, idx) => {
          const isAns = picked !== null && idx === q.answer;
          const isWrong = picked === idx && idx !== q.answer;
          return <button key={idx} onClick={() => { if (picked !== null) return; setPicked(idx); if (idx === q.answer) { setScore((s) => s + 1); addXP(5); } }} className={`text-right px-4 py-3 rounded-2xl border-2 font-bold text-sm ${isAns ? "border-emerald-400 bg-emerald-50" : isWrong ? "border-rose-400 bg-rose-50" : "border-slate-100 hover:border-amber-300 bg-slate-50/50"}`}>{op} {isAns && "✅"} {isWrong && "❌"}</button>;
        })}
      </div>
      {picked !== null && <div className="mt-3 text-[13px] bg-amber-50 border border-amber-200 rounded-2xl p-3">💡 {q.explainFa}</div>}
      <button disabled={picked === null} onClick={() => { if (qi + 1 >= qs.length) { setFin(true); addXP(20); } else { setQi((i) => i + 1); setPicked(null); } }} className="mt-4 w-full py-3 rounded-2xl btn-magic text-white font-black disabled:opacity-40">{qi + 1 >= qs.length ? "🏁 پایان" : "بعدی ←"}</button>
    </div>
  );
}

function splitSentences(s: string): string[] {
  const m = s.match(/[^.!?؟!]+[.!?؟!]+/g);
  return ((m && m.length ? m : [s]) as string[]).map((x) => x.trim()).filter(Boolean);
}

function SentenceTrainer({ storyEn, storyFa, slow }: { storyEn: string; storyFa: string; slow: boolean }) {
  const en = useMemo(() => splitSentences(storyEn), [storyEn]);
  const fa = useMemo(() => splitSentences(storyFa), [storyFa]);
  const [cur, setCur] = useState(-1);
  const [auto, setAuto] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stopRef = useRef(false);

  const playOne = (i: number, slowRate: boolean) => {
    try {
      const s = window.speechSynthesis;
      s.cancel();
      const u = new SpeechSynthesisUtterance(en[i]);
      u.lang = "en-US";
      u.rate = slowRate ? 0.55 : 0.95;
      s.speak(u);
    } catch {}
    setCur(i);
  };
  const stopAll = () => {
    stopRef.current = true;
    setAuto(false);
    if (timer.current) clearTimeout(timer.current);
    try { window.speechSynthesis.cancel(); } catch {}
  };
  useEffect(() => () => {
    stopRef.current = true;
    if (timer.current) clearTimeout(timer.current);
    try { window.speechSynthesis.cancel(); } catch {}
  }, []);
  const playAll = () => {
    stopRef.current = false;
    setAuto(true);
    let i = 0;
    const step = () => {
      if (stopRef.current || i >= en.length) { setAuto(false); return; }
      playOne(i, slow);
      const words = en[i].split(/\s+/).length;
      timer.current = setTimeout(() => { i++; step(); }, words * 480 + 900);
    };
    step();
  };

  return (
    <div className="mt-5 bg-white rounded-3xl p-6 border shadow">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="font-black">🎧 مربی جمله‌به‌جمله — گوش بده، تکرار کن، مسلط شو!</div>
        {!auto
          ? <button onClick={playAll} className="px-4 py-2 rounded-2xl btn-magic text-white text-xs font-black">▶ پخش پشت‌سرهم همه</button>
          : <button onClick={stopAll} className="px-4 py-2 rounded-2xl bg-rose-500 text-white text-xs font-black">⏹ توقف</button>}
      </div>
      <div className="mt-3 space-y-2">
        {en.map((s, i) => (
          <div key={i} className={`rounded-2xl border-2 p-3 transition ${cur === i ? "border-indigo-400 bg-indigo-50" : "border-slate-100"}`}>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-black text-slate-400">جمله {i + 1}</span>
              <div className="flex gap-1.5">
                <button onClick={() => playOne(i, false)} className="px-3 py-1.5 rounded-xl bg-indigo-100 text-indigo-700 text-xs font-black">🔊 عادی</button>
                <button onClick={() => playOne(i, true)} className="px-3 py-1.5 rounded-xl bg-amber-100 text-amber-800 text-xs font-black">🐢 شمرده</button>
              </div>
            </div>
            <div className="mt-1 font-en font-bold text-[15px]" dir="ltr" style={{ textAlign: "left" }}>{s}</div>
            {fa[i] && <div className="text-xs text-slate-500 mt-0.5">{fa[i]}</div>}
          </div>
        ))}
      </div>
      <p className="mt-3 text-[12px] text-slate-500 leading-6">💡 روش کامل: اول «پخش پشت‌سرهم» را گوش بده ← بعد هر جمله را جدا بشنو و ۳ بار بلند تکرار کن ← آخر در بخش مکالمه ضبط کن و نمره بگیر 🎤</p>
    </div>
  );
}

function ConstructBox({ onDone }: { onDone: () => void }) {
  const [v, setV] = useState("");
  const [list, setList] = useState<string[]>([]);
  return (
    <div className="mt-3">
      <textarea value={v} onChange={(e) => setV(e.target.value)} rows={3} placeholder="...جمله‌ات را اینجا بنویس" className="w-full rounded-2xl p-3 text-sm text-slate-900" />
      <button onClick={() => { if (v.trim().length > 3) { setList([...list, v.trim()]); setV(""); onDone(); } }} className="mt-2 w-full py-2.5 rounded-2xl bg-amber-400 text-slate-900 font-black text-sm">ثبت جمله (+۵ XP) ✨</button>
      <div className="mt-2 space-y-1.5">
        {list.map((s, i) => <div key={i} className="bg-white/10 rounded-xl px-3 py-2 text-sm">✅ {s}</div>)}
      </div>
    </div>
  );
}
