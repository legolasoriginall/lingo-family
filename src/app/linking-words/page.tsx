"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { speak } from "@/lib/client";
import {
  LINKING_WORDS, LINK_CATS, LINK_CAT_ICONS, searchLinking, type LinkWord,
} from "@/lib/linking-words";
import { faNum } from "@/lib/stats";

const REG_STYLE: Record<string, string> = {
  "محاوره": "bg-emerald-50 text-emerald-700",
  "همه‌جا": "bg-indigo-50 text-indigo-700",
  "نوشتاری": "bg-purple-50 text-purple-700",
};

function LinkCard({ l, practice, open, onToggle }: { l: LinkWord; practice: boolean; open: boolean; onToggle: () => void }) {
  const show = !practice || open;
  return (
    <div
      onClick={() => practice && onToggle()}
      className={`bg-white rounded-3xl p-4 border shadow-sm card-hover ${practice && !show ? "cursor-pointer hover:border-amber-300" : ""}`}
    >
      <div className="flex items-center gap-2 flex-wrap">
        <span className="font-en font-black text-slate-800 text-[16px]" dir="ltr" style={{ textAlign: "left" }}>{l.word}</span>
        <button
          onClick={(e) => { e.stopPropagation(); speak(l.exEn); }}
          className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-700 shrink-0 text-sm"
          aria-label="پخش مثال"
        >🔊</button>
        <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${REG_STYLE[l.register]}`}>{l.register}</span>
        <span className="mr-auto text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{LINK_CAT_ICONS[l.cat]} {l.cat}</span>
      </div>
      {show ? (
        <div className="mt-1 font-black text-sm">{l.fa}</div>
      ) : (
        <div className="mt-1 text-[11px] text-amber-700 font-black">🤔 معنی و کاربردش چیست؟ روی کارت بزن.</div>
      )}
      <div className="mt-2 bg-slate-50 rounded-xl p-2">
        <div className="font-en text-[12px] font-bold text-slate-700" dir="ltr" style={{ textAlign: "left" }}>{l.exEn}</div>
        {show && <div className="text-[11px] text-slate-500 mt-0.5">{l.exFa}</div>}
      </div>
      {show && l.tip && (
        <div className="mt-2 text-[11px] bg-amber-50 border border-amber-200 rounded-xl p-2 leading-5">💡 {l.tip}</div>
      )}
    </div>
  );
}

export default function LinkingWordsPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("همه");
  const [practice, setPractice] = useState(false);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const list = useMemo(() => searchLinking(q, cat), [q, cat]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🔗 {faNum(LINKING_WORDS.length)} کلمهٔ ربط برای جمله‌های روان</h1>
      <p className="text-center text-slate-500 text-sm mt-1">
        however، although، because of، therefore، for example… — جمله‌های کوتاه را به هم وصل کن، درست و طبیعی بنویس
      </p>

      <div className="mt-5 max-w-xl mx-auto">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="جست‌وجو... مثل however یا «نتیجه»"
          className="w-full px-5 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow text-sm"
        />
      </div>

      <div className="mt-4 flex gap-2 justify-center flex-wrap text-sm font-black">
        <button onClick={() => setCat("همه")} className={`px-4 py-2 rounded-full border ${cat === "همه" ? "btn-magic text-white" : "bg-white"}`}>
          همه ({faNum(LINKING_WORDS.length)})
        </button>
        {LINK_CATS.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`px-4 py-2 rounded-full border ${cat === c ? "btn-magic text-white" : "bg-white"}`}>
            {LINK_CAT_ICONS[c]} {c} ({faNum(LINKING_WORDS.filter((l) => l.cat === c).length)})
          </button>
        ))}
        <button
          onClick={() => { setPractice((p) => !p); setRevealed({}); }}
          className={`px-4 py-2 rounded-full border ${practice ? "bg-amber-500 text-white border-amber-500" : "bg-white"}`}
        >
          {practice ? "🙈 حالت تمرین روشن" : "🎯 حالت تمرین"}
        </button>
      </div>

      <div className="mt-3 flex gap-3 justify-center flex-wrap text-[11px] font-bold text-slate-500">
        <span><span className="inline-block w-2 h-2 rounded-full bg-emerald-400 ml-1" />محاوره: در صحبت روزمره</span>
        <span><span className="inline-block w-2 h-2 rounded-full bg-indigo-400 ml-1" />همه‌جا: صحبت و نوشتار</span>
        <span><span className="inline-block w-2 h-2 rounded-full bg-purple-400 ml-1" />نوشتاری: ایمیل و انشای رسمی</span>
      </div>

      <div className="mt-5 grid md:grid-cols-2 gap-3">
        {list.map((l) => (
          <LinkCard
            key={l.id}
            l={l}
            practice={practice}
            open={!!revealed[l.id]}
            onToggle={() => setRevealed((r) => ({ ...r, [l.id]: !r[l.id] }))}
          />
        ))}
      </div>
      {list.length === 0 && <p className="text-center text-slate-400 font-bold mt-8">موردی پیدا نشد 🔍</p>}

      <div className="mt-8 rounded-3xl bg-violet-50 border border-violet-200 p-5 text-[13px] leading-7">
        ✍️ <b>سه جفت را قاطی نکن:</b> <b>but</b> بین دو جمله می‌آید اما <b>however</b> آغاز جملهٔ بعد و با کاما؛
        <b> although</b> + جمله اما <b>despite</b> + اسم؛ <b>because</b> + جمله اما <b>because of</b> + اسم.
        هر روز دو جملهٔ کوتاه بنویس و با یکی از این کلمه‌ها به هم وصل کن.
      </div>

      <div className="mt-8 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/verb-patterns" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">🧩 الگوی فعل</Link>
        <Link href="/writing" className="px-6 py-3 rounded-2xl bg-white border font-black">✍️ تمرین نوشتن</Link>
        <Link href="/tutor" className="px-6 py-3 rounded-2xl bg-white border font-black">🦉 آزمون کلمات ربط از معلم</Link>
      </div>
    </div>
  );
}
