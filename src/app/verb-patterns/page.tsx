"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { speak } from "@/lib/client";
import {
  VERB_PATTERNS, PATTERN_KINDS, searchVerbPatterns, type VerbPattern, type PatternKind,
} from "@/lib/verb-patterns";
import { faNum } from "@/lib/stats";

const KIND_STYLE: Record<PatternKind, string> = {
  "gerund": "bg-sky-50 text-sky-700 border-sky-200",
  "infinitive": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "both-same": "bg-amber-50 text-amber-700 border-amber-200",
  "both-different": "bg-rose-50 text-rose-700 border-rose-200",
};

function PatternCard({ v, practice, open, onToggle }: { v: VerbPattern; practice: boolean; open: boolean; onToggle: () => void }) {
  const show = !practice || open;
  const kind = PATTERN_KINDS.find((k) => k.kind === v.kind);
  return (
    <div
      onClick={() => practice && onToggle()}
      className={`bg-white rounded-3xl p-4 border shadow-sm card-hover ${practice && !show ? "cursor-pointer hover:border-amber-300" : ""}`}
    >
      <div className="flex items-center gap-2 flex-wrap">
        <span className="font-en font-black text-slate-800 text-[16px]" dir="ltr" style={{ textAlign: "left" }}>{v.verb}</span>
        <span className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${KIND_STYLE[v.kind]}`}>{kind?.emoji} {kind?.label}</span>
        <span className="text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{v.level}</span>
        <button
          onClick={(e) => { e.stopPropagation(); speak(v.exEn); }}
          className="mr-auto w-8 h-8 rounded-xl bg-indigo-50 text-indigo-700 shrink-0 text-sm"
          aria-label="پخش مثال"
        >🔊</button>
      </div>
      <div className="mt-1 font-en text-[13px] font-black text-indigo-700" dir="ltr" style={{ textAlign: "left" }}>{v.form}</div>
      {show ? (
        <div className="mt-1 font-black text-sm">{v.fa}</div>
      ) : (
        <div className="mt-1 text-[11px] text-amber-700 font-black">🤔 معنی‌اش چیست؟ روی کارت بزن.</div>
      )}
      <div className="mt-2 bg-slate-50 rounded-xl p-2">
        <div className="font-en text-[12px] font-bold text-slate-700" dir="ltr" style={{ textAlign: "left" }}>{v.exEn}</div>
        {show && <div className="text-[11px] text-slate-500 mt-0.5">{v.exFa}</div>}
      </div>
      {show && v.wrongEn && (
        <div className="mt-2 text-[11px] bg-rose-50 border border-rose-100 text-rose-700 rounded-xl p-2 font-en" dir="ltr" style={{ textAlign: "left" }}>
          ❌ {v.wrongEn}
        </div>
      )}
      {show && v.note && (
        <div className={`mt-2 text-[11px] rounded-xl p-2 leading-6 border ${v.kind === "both-different" ? "bg-rose-50 border-rose-200" : "bg-amber-50 border-amber-200"}`}>
          {v.kind === "both-different" ? "⚠️ " : "💡 "}{v.note}
        </div>
      )}
    </div>
  );
}

export default function VerbPatternsPage() {
  const [q, setQ] = useState("");
  const [kind, setKind] = useState("همه");
  const [practice, setPractice] = useState(false);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const list = useMemo(() => searchVerbPatterns(q, kind), [q, kind]);
  const active = PATTERN_KINDS.find((k) => k.kind === kind);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🧩 {faNum(VERB_PATTERNS.length)} الگوی فعل: ing یا to؟</h1>
      <p className="text-center text-slate-500 text-sm mt-1">
        enjoy doing، want to do، stop doing / stop to do… — بعد از هر فعل کدام شکل می‌آید؟ با مثال، غلط رایج و نکتهٔ معنی
      </p>

      <div className="mt-5 max-w-xl mx-auto">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="جست‌وجو... مثل enjoy یا «توقف»"
          className="w-full px-5 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow text-sm"
        />
      </div>

      <div className="mt-4 flex gap-2 justify-center flex-wrap text-sm font-black">
        <button onClick={() => setKind("همه")} className={`px-4 py-2 rounded-full border ${kind === "همه" ? "btn-magic text-white" : "bg-white"}`}>
          همه ({faNum(VERB_PATTERNS.length)})
        </button>
        {PATTERN_KINDS.map((k) => (
          <button key={k.kind} onClick={() => setKind(k.kind)} className={`px-4 py-2 rounded-full border ${kind === k.kind ? "btn-magic text-white" : "bg-white"}`}>
            {k.emoji} {k.label} ({faNum(VERB_PATTERNS.filter((v) => v.kind === k.kind).length)})
          </button>
        ))}
        <button
          onClick={() => { setPractice((p) => !p); setRevealed({}); }}
          className={`px-4 py-2 rounded-full border ${practice ? "bg-amber-500 text-white border-amber-500" : "bg-white"}`}
        >
          {practice ? "🙈 حالت تمرین روشن" : "🎯 حالت تمرین"}
        </button>
      </div>

      {active && (
        <div className={`mt-4 rounded-2xl border p-4 text-[13px] font-bold ${KIND_STYLE[active.kind]}`}>
          {active.emoji} <b>{active.label}:</b> {active.desc}
        </div>
      )}

      <div className="mt-5 grid md:grid-cols-2 gap-3">
        {list.map((v) => (
          <PatternCard
            key={v.id}
            v={v}
            practice={practice}
            open={!!revealed[v.id]}
            onToggle={() => setRevealed((r) => ({ ...r, [v.id]: !r[v.id] }))}
          />
        ))}
      </div>
      {list.length === 0 && <p className="text-center text-slate-400 font-bold mt-8">موردی پیدا نشد 🔍</p>}

      <div className="mt-8 rounded-3xl bg-rose-50 border border-rose-200 p-5 text-[13px] leading-7">
        ⚠️ <b>پنج فعل که معنی را عوض می‌کنند:</b> stop، remember، forget، try، regret.
        <br />• He stopped smoking = سیگار را ترک کرد / He stopped to smoke = ایستاد تا سیگار بکشد.
        <br />• I remember locking it = یادم است قفل کردم / Remember to lock it = یادت باشد قفل کنی.
      </div>

      <div className="mt-8 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/collocations" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">🧱 هم‌نشینی‌ها</Link>
        <Link href="/grammar" className="px-6 py-3 rounded-2xl bg-white border font-black">🧠 مرجع گرامر</Link>
        <Link href="/tutor" className="px-6 py-3 rounded-2xl bg-white border font-black">🦉 آزمون الگوی فعل از معلم</Link>
      </div>
    </div>
  );
}
