"use client";

import { useEffect, useMemo, useState } from "react";
import { VIDEO_LESSONS, VIDEO_TOTAL_STEPS, type VideoLesson } from "@/lib/video-lessons";
import { speak, stopSpeak } from "@/lib/client";
import { readStored, writeStored } from "@/lib/browser";
import { Confetti } from "@/components/confetti";
import { faNum } from "@/lib/fa-num";

const WATCH_KEY = "lf_video_watched";

function loadWatched(): string[] {
  try { return JSON.parse(readStored(WATCH_KEY) || "[]") as string[]; } catch { return []; }
}

export default function VideoLessonsPage() {
  const [epId, setEpId] = useState<string | null>(null);
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [watched, setWatched] = useState<string[]>([]);
  const [celebrate, setCelebrate] = useState(false);

  const ep = useMemo(() => VIDEO_LESSONS.find((v) => v.id === epId) ?? null, [epId]);

  // خواندن فهرست دیده‌شده‌ها فقط سمت مرورگر؛ انتقال به رندر باعث ناهم‌خوانی hydration می‌شود.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setWatched(loadWatched()); }, []);

  // خط زمانی پخش: هر گام ~۳٫۲ ثانیه (تقسیم بر سرعت)، با گویندگی و انیمیشن
  useEffect(() => {
    if (!ep || !playing) return;
    const step = ep.steps[idx];
    if (sound) speak(step.say, undefined, { rate: 0.9 * speed });
    const t = setTimeout(() => {
      if (idx < ep.steps.length - 1) {
        setIdx((i) => i + 1);
      } else {
        setPlaying(false);
        setCelebrate(true);
        const w = loadWatched();
        if (!w.includes(ep.id)) {
          const next = [...w, ep.id];
          writeStored(WATCH_KEY, JSON.stringify(next));
          setWatched(next);
        }
      }
    }, 3200 / speed);
    return () => clearTimeout(t);
  }, [ep, idx, playing, sound, speed]);

  useEffect(() => () => stopSpeak(), []);

  const open = (v: VideoLesson) => {
    stopSpeak();
    setEpId(v.id);
    setIdx(0);
    setPlaying(true);
  };
  const back = () => { stopSpeak(); setPlaying(false); setEpId(null); };
  const step = ep?.steps[idx];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Confetti show={celebrate} onDone={() => setCelebrate(false)} />
      <h1 className="text-3xl font-black text-center anim-pop">🎬 ویدیوهای آموزشی متحرک</h1>
      <p className="text-center text-slate-500 text-sm mt-1">
        {faNum(VIDEO_LESSONS.length)} قسمت • {faNum(VIDEO_TOTAL_STEPS)} صحنهٔ متحرک با گویندگی انگلیسی و زیرنویس فارسی — مثل کارتون‌های کتاب، ولی تعاملی و آفلاین!
      </p>

      {!ep ? (
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {VIDEO_LESSONS.map((v) => (
            <button key={v.id} onClick={() => open(v)}
              className="text-right rounded-3xl bg-white border-2 border-indigo-100 shadow p-5 hover:shadow-xl hover:-translate-y-1 transition-all group">
              <div className="text-5xl anim-float inline-block group-hover:anim-wiggle">{v.emoji}</div>
              <div className="mt-3 font-black">{v.titleFa}{watched.includes(v.id) ? " ✅" : ""}</div>
              <div className="text-xs text-slate-500 font-bold mt-1 leading-5">{v.descFa}</div>
              <div className="mt-3 flex items-center gap-2">
                <span className="text-[10px] font-black px-2 py-1 rounded-full bg-indigo-50 text-indigo-700">{v.level}</span>
                <span className="text-[10px] font-black px-2 py-1 rounded-full bg-amber-50 text-amber-700">{faNum(v.steps.length)} صحنه</span>
                <span className="text-[10px] font-black px-2 py-1 rounded-full btn-magic text-white mr-auto">▶ پخش</span>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="mt-6 max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-3">
            <button onClick={back} className="px-4 py-2 rounded-xl bg-white border-2 border-indigo-100 font-black text-sm hover:bg-indigo-50">→ همه قسمت‌ها</button>
            <div className="font-black">{ep.emoji} {ep.titleFa}</div>
            <div className="text-xs font-bold text-slate-500">صحنهٔ {faNum(idx + 1)} از {faNum(ep.steps.length)}</div>
          </div>

          {/* صحنهٔ ویدیو */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-800"
            style={{ background: step?.color ? `linear-gradient(160deg, ${step.color}33, ${step.color}66)` : "linear-gradient(160deg,#1e1b4b,#312e81)" }}>
            <div className="aspect-video flex flex-col items-center justify-center gap-2 p-6">
              <div key={idx} className="text-7xl sm:text-8xl anim-pop drop-shadow-lg">{step?.emoji}</div>
              {step?.big && (
                <div key={`b${idx}`} className="font-en text-5xl sm:text-6xl font-black anim-pop drop-shadow" dir="ltr"
                  style={{ color: step.color && ep.id === "colors" ? "#1e293b" : "#ffffff", textShadow: "0 2px 12px rgba(0,0,0,.25)" }}>
                  {step.big}
                </div>
              )}
              <div key={`s${idx}`} className="font-en text-lg sm:text-2xl font-black text-center anim-pop" dir="ltr" style={{ color: "#fff", textShadow: "0 2px 8px rgba(0,0,0,.4)" }}>
                {step?.say}
              </div>
              <div key={`f${idx}`} className="text-sm sm:text-base font-black text-center px-4 py-1.5 rounded-full bg-black/30 text-white anim-pop">
                {step?.fa}
              </div>
            </div>
            {!playing && (
              <button onClick={() => { if (idx === ep.steps.length - 1) setIdx(0); setPlaying(true); }}
                className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors" aria-label="پخش">
                <span className="w-20 h-20 rounded-full btn-magic text-white text-3xl flex items-center justify-center shadow-2xl anim-pop">▶</span>
              </button>
            )}
          </div>

          {/* نوار پیشرفت */}
          <div className="mt-3 flex gap-1">
            {ep.steps.map((_, i) => (
              <button key={i} onClick={() => { setIdx(i); setPlaying(true); }} aria-label={`صحنهٔ ${i + 1}`}
                className={`h-2 flex-1 rounded-full transition-colors ${i < idx ? "bg-indigo-400" : i === idx ? "btn-magic" : "bg-slate-200 hover:bg-slate-300"}`} />
            ))}
          </div>

          {/* کنترل‌ها */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            <button onClick={() => { setIdx(0); setPlaying(true); }} className="px-3 py-2 rounded-xl bg-white border-2 border-indigo-100 font-black text-sm hover:bg-indigo-50">🔁 از اول</button>
            <button onClick={() => { setIdx((i) => Math.max(0, i - 1)); setPlaying(true); }} className="px-3 py-2 rounded-xl bg-white border-2 border-indigo-100 font-black text-sm hover:bg-indigo-50">⏮ قبلی</button>
            <button onClick={() => setPlaying((p) => !p)} className="px-6 py-2 rounded-xl btn-magic text-white font-black text-sm">{playing ? "⏸ توقف" : "▶ پخش"}</button>
            <button onClick={() => { setIdx((i) => Math.min(ep.steps.length - 1, i + 1)); setPlaying(true); }} className="px-3 py-2 rounded-xl bg-white border-2 border-indigo-100 font-black text-sm hover:bg-indigo-50">بعدی ⏭</button>
            <button onClick={() => setSound((s) => !s)} className={`px-3 py-2 rounded-xl font-black text-sm border-2 ${sound ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-slate-100 border-slate-200 text-slate-500"}`}>{sound ? "🔊 صدا روشن" : "🔇 بی‌صدا"}</button>
            <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))} className="px-3 py-2 rounded-xl bg-white border-2 border-indigo-100 font-black text-sm" aria-label="سرعت پخش">
              <option value={0.75}>🐢 آهسته</option>
              <option value={1}>▶ معمولی</option>
              <option value={1.25}>🐇 تند</option>
            </select>
          </div>
          <p className="mt-3 text-center text-[11px] text-slate-400 font-bold">💡 هر صحنه را که شنیدی، بلند تکرار کن — تقلید صدا، لهجه را می‌سازد!</p>
        </div>
      )}
    </div>
  );
}