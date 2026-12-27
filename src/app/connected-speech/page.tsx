"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { CONNECTED_CATS, CONNECTED_ITEMS, type ConnectedItem } from "@/lib/connected-speech";
import { faNum, STATS } from "@/lib/stats";
import { SpeakButtons } from "@/components/speak";

const LEVELS = ["همه", "A2", "B1", "B2", "C1"];

function ConnectedCard({ x }: { x: ConnectedItem }) {
  return (
    <div className="bg-white rounded-3xl p-4 border shadow-sm card-hover">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-[10px] font-black bg-fuchsia-50 text-fuchsia-700 px-2 py-0.5 rounded-full">{x.cat}</span>
        <span className="text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{x.level}</span>
        <span className="mr-auto text-xs font-black text-slate-700">{x.titleFa}</span>
      </div>
      <div className="font-en font-black text-[15px] text-indigo-700 mt-2" dir="ltr" style={{ textAlign: "left" }}>{x.title}</div>
      <div className="mt-2 bg-indigo-50 border border-indigo-100 rounded-xl p-2 font-en text-[12px] font-bold text-indigo-900 overflow-x-auto" dir="ltr" style={{ textAlign: "left" }}>{x.ipa}</div>
      <div className="text-[12px] text-slate-600 mt-2 leading-6">{x.fa}</div>
      <div className="mt-2 bg-emerald-50 border border-emerald-200 rounded-xl p-2.5">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-en text-[13px] font-black text-emerald-900" dir="ltr" style={{ textAlign: "left" }}>{x.example}</span>
          <SpeakButtons text={x.example} variant="plain" className="mr-auto" />
        </div>
        <div className="text-[11px] text-slate-600 mt-0.5">{x.exampleFa}</div>
      </div>
      <div className="mt-2 bg-amber-50 border border-amber-200 rounded-xl p-2 text-[12px] leading-6">
        <span className="font-black text-amber-800">🗣️ تمرین: </span>{x.tip}
      </div>
      <div className="mt-2 grid gap-1 text-[11px] leading-5">
        <div className="bg-blue-50/70 rounded-lg px-2 py-1"><b className="text-blue-800">🇺🇸</b> {x.usNote}</div>
        <div className="bg-emerald-50/70 rounded-lg px-2 py-1"><b className="text-emerald-800">🇬🇧</b> {x.ukNote}</div>
      </div>
    </div>
  );
}

export default function ConnectedSpeechPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("همه");
  const [level, setLevel] = useState("همه");

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return CONNECTED_ITEMS.filter((x) =>
      (cat === "همه" || x.cat === cat) &&
      (level === "همه" || x.level === level) &&
      (!s || [x.title, x.titleFa, x.fa, x.ipa, x.example, x.exampleFa, x.tip, x.cat].join(" ").toLowerCase().includes(s)),
    );
  }, [q, cat, level]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-5">
      <div className="bg-gradient-to-l from-fuchsia-600 via-rose-500 to-orange-500 text-white rounded-3xl p-5 shadow-lg">
        <div className="text-xs font-black opacity-80">چرا بومی‌ها آنچه نوشته می‌شود را نمی‌گویند؟</div>
        <h1 className="text-2xl font-black mt-1">🎙️ {faNum(STATS.connectedSpeech)} قاعدهٔ گفتار پیوسته و آهنگ صدا</h1>
        <p className="text-sm opacity-90 mt-1 leading-6">
          وصل صامت به مصوت، حذف صداها، همگونی، شکل ضعیف، تکیه و آهنگ — با نماد IPA، مثالِ شنیدنی و نکتهٔ جداگانه برای 🇺🇸 و 🇬🇧.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link href="/tutor" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">🦉 آزمون گفتار پیوسته بگیر</Link>
          <Link href="/us-vs-uk" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">🇺🇸🇬🇧 تفاوت لهجه‌ها</Link>
          <Link href="/minimal-pairs" className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-black hover:bg-white/30">🎧 حداقل جفت‌ها</Link>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-3 border space-y-2">
        <input value={q} onChange={(e) => setQ(e.target.value)}
          placeholder="جستجو: Linking، gonna، assimilation، تکیه…"
          className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-fuchsia-400" />
        <div className="flex flex-wrap gap-1.5">
          {["همه", ...CONNECTED_CATS].map((k) => (
            <button key={k} onClick={() => setCat(k)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-black ${cat === k ? "bg-fuchsia-600 text-white" : "bg-slate-100 text-slate-600"}`}>
              {k}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {LEVELS.map((l) => (
            <button key={l} onClick={() => setLevel(l)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-black ${level === l ? "bg-rose-500 text-white" : "bg-slate-100 text-slate-600"}`}>
              {l === "همه" ? "همهٔ سطح‌ها" : l}
            </button>
          ))}
        </div>
      </div>

      <div className="text-xs font-black text-slate-500 px-1">
        {faNum(list.length)} قاعده یافت‌شده • example را بلند بخوان و سپس با همزبان مقایسه کن
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {list.map((x) => <ConnectedCard key={x.id} x={x} />)}
      </div>
      {!list.length && <div className="text-center text-sm text-slate-500 py-10">چیزی پیدا نشد؛ عبارت کوتاه‌تری جستجو کن.</div>}
    </div>
  );
}
