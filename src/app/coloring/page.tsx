"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type SVGProps } from "react";
import { COLORING_SCENES, COLORING_PALETTE, type ColoringScene } from "@/lib/coloring-scenes";
import { speak } from "@/lib/client";
import { readStored, writeStored } from "@/lib/browser";
import { Confetti } from "@/components/confetti";
import { faNum } from "@/lib/fa-num";

const STORE_KEY = "lf_coloring_v1";
type Store = Record<string, Record<string, string>>;

function loadStore(): Store {
  try { return JSON.parse(readStored(STORE_KEY) || "{}") as Store; } catch { return {}; }
}

export default function ColoringPage() {
  const [sceneId, setSceneId] = useState(COLORING_SCENES[0].id);
  const scene = useMemo(() => COLORING_SCENES.find((s) => s.id === sceneId) ?? COLORING_SCENES[0], [sceneId]);
  const [fills, setFills] = useState<Record<string, string>>({});
  const [history, setHistory] = useState<Record<string, string>[]>([]);
  const [color, setColor] = useState("#ef4444");
  const [eraser, setEraser] = useState(false);
  const [celebrate, setCelebrate] = useState(false);
  const [store, setStore] = useState<Store>({});
  const svgRef = useRef<SVGSVGElement>(null);
  const celebratedRef = useRef<Set<string>>(new Set());

  // بارگذاری رنگ‌های ذخیره‌شده هنگام تعویض صحنه
  useEffect(() => {
    const s = loadStore();
    // خواندن localStorage فقط سمت مرورگر؛ انتقال به رندر باعث ناهم‌خوانی hydration می‌شود.
    /* eslint-disable react-hooks/set-state-in-effect */
    setStore(s);
    setFills(s[sceneId] ?? {});
    setHistory([]);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [sceneId]);

  const persist = useCallback((next: Record<string, string>) => {
    const s = loadStore();
    s[sceneId] = next;
    writeStored(STORE_KEY, JSON.stringify(s));
    setStore(s);
  }, [sceneId]);

  const paint = (regionId: string) => {
    setHistory((h) => [...h.slice(-49), fills]);
    const next = { ...fills };
    if (eraser) delete next[regionId]; else next[regionId] = color;
    setFills(next);
    persist(next);
    const total = scene.regions.length;
    const done = Object.keys(next).length;
    if (done === total && !celebratedRef.current.has(sceneId)) {
      celebratedRef.current.add(sceneId);
      setCelebrate(true);
    }
  };

  const undo = () => {
    setHistory((h) => {
      if (!h.length) return h;
      const prev = h[h.length - 1];
      setFills(prev);
      persist(prev);
      return h.slice(0, -1);
    });
  };

  const reset = () => {
    setHistory((h) => [...h.slice(-49), fills]);
    setFills({});
    persist({});
    celebratedRef.current.delete(sceneId);
  };

  const download = () => {
    const node = svgRef.current;
    if (!node) return;
    const clone = node.cloneNode(true) as SVGSVGElement;
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    const xml = new XMLSerializer().serializeToString(clone);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 1200; canvas.height = 900;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const a = document.createElement("a");
      a.download = `coloring-${scene.id}.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
    };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml);
  };

  const doneCount = Object.keys(fills).length;
  const total = scene.regions.length;
  const pct = Math.round((doneCount / total) * 100);
  const sceneDone = (s: ColoringScene) => Object.keys(store[s.id] ?? {}).length === s.regions.length;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Confetti show={celebrate} onDone={() => setCelebrate(false)} />
      <h1 className="text-3xl font-black text-center anim-pop">🎨 رنگ‌آمیزی جادویی</h1>
      <p className="text-center text-slate-500 text-sm mt-1">
        مثل کتاب‌های فمیلی رنگ کن — ولی اینجا زنده است! یک رنگ انتخاب کن و روی هر قسمت بزن. واژه‌های انگلیسی هر تصویر را هم بشنو 🔊
      </p>

      {/* انتخاب صحنه */}
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {COLORING_SCENES.map((s) => (
          <button key={s.id} onClick={() => setSceneId(s.id)}
            className={`px-4 py-2 rounded-2xl border-2 font-black text-sm transition-all hover:scale-105 ${s.id === sceneId ? "btn-magic text-white border-transparent" : "bg-white border-indigo-100"}`}>
            <span className="text-lg ml-1">{s.emoji}</span>{s.titleFa}{sceneDone(s) ? " ✅" : ""}
          </button>
        ))}
      </div>

      <div className="mt-5 grid lg:grid-cols-[1fr_260px] gap-5 items-start">
        {/* بوم رنگ‌آمیزی */}
        <div className="rounded-3xl bg-white border-2 border-indigo-100 shadow-lg p-4">
          <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
            <div className="font-black">{scene.emoji} {scene.titleFa}</div>
            <div className="text-xs font-bold text-slate-500">{faNum(doneCount)} از {faNum(total)} قسمت • {faNum(pct)}٪</div>
          </div>
          <div className="h-2 rounded-full bg-slate-100 overflow-hidden mb-3">
            <div className="h-full btn-magic transition-all duration-500" style={{ width: `${pct}%` }} />
          </div>
          <svg ref={svgRef} viewBox="0 0 400 300" className="w-full rounded-2xl border border-slate-200 select-none" role="img" aria-label={`تصویر رنگ‌آمیزی ${scene.titleFa}`}>
            {scene.regions.map((r) => {
              const Tag = r.shape as "rect";
              return (
                <Tag
                  key={r.id}
                  {...(r.attrs as SVGProps<SVGRectElement>)}
                  fill={fills[r.id] ?? "#ffffff"}
                  stroke="#334155"
                  strokeWidth={2.5}
                  strokeLinejoin="round"
                  className="cursor-pointer transition-[fill] duration-200 hover:opacity-80"
                  onClick={() => paint(r.id)}
                >
                  <title>{r.label}</title>
                </Tag>
              );
            })}
          </svg>
          <div className="mt-3 flex flex-wrap gap-2 justify-center">
            <button onClick={undo} disabled={!history.length} className="px-4 py-2 rounded-xl bg-slate-100 font-black text-sm disabled:opacity-40 hover:bg-slate-200">↩️ برگردان</button>
            <button onClick={reset} className="px-4 py-2 rounded-xl bg-rose-50 text-rose-700 font-black text-sm hover:bg-rose-100">🧹 از نو</button>
            <button onClick={download} className="px-4 py-2 rounded-xl btn-magic text-white font-black text-sm">⬇️ دانلود نقاشی (PNG)</button>
          </div>
        </div>

        {/* ابزارها */}
        <div className="rounded-3xl bg-white border-2 border-indigo-100 shadow-lg p-4 space-y-4">
          <div>
            <div className="font-black text-sm mb-2">🖌️ رنگ را انتخاب کن</div>
            <div className="grid grid-cols-6 gap-2">
              {COLORING_PALETTE.map((c) => (
                <button key={c} onClick={() => { setColor(c); setEraser(false); }} aria-label={`رنگ ${c}`}
                  className={`w-9 h-9 rounded-full border-2 transition-transform hover:scale-110 ${color === c && !eraser ? "border-slate-800 scale-110 ring-2 ring-indigo-300" : "border-slate-200"}`}
                  style={{ background: c }} />
              ))}
            </div>
            <label className="mt-3 flex items-center gap-2 text-xs font-bold text-slate-500 cursor-pointer">
              🌈 رنگ دلخواه:
              <input type="color" value={color} onChange={(e) => { setColor(e.target.value); setEraser(false); }} className="w-10 h-8 rounded cursor-pointer border-0 bg-transparent" />
            </label>
            <button onClick={() => setEraser((v) => !v)}
              className={`mt-2 w-full px-3 py-2 rounded-xl font-black text-sm border-2 ${eraser ? "bg-slate-800 text-white border-slate-800" : "bg-white border-slate-200 hover:bg-slate-50"}`}>
              🧽 پاک‌کن {eraser ? "(روشن)" : ""}
            </button>
          </div>
          <div>
            <div className="font-black text-sm mb-2">🔊 واژه‌های این تصویر</div>
            <div className="space-y-1.5">
              {scene.words.map((w) => (
                <button key={w.en} onClick={() => speak(w.en)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-sm font-bold">
                  <span className="font-en" dir="ltr">{w.en}</span>
                  <span className="text-slate-500">{w.fa} 🔊</span>
                </button>
              ))}
            </div>
          </div>
          <p className="text-[11px] text-slate-400 font-bold leading-5">
            💡 نکته: هنگام رنگ کردن، واژهٔ انگلیسی هر قسمت را بلند بگو — رنگ‌آمیزی + واژه = یادگیری دوبل!
          </p>
        </div>
      </div>
    </div>
  );
}