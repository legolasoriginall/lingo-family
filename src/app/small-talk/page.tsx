"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import {
  SMALL_TALK, SMALL_TALK_CATS, SMALL_TALK_CAT_ICONS, searchSmallTalk, type SmallTalkItem,
} from "@/lib/small-talk";
import { faNum } from "@/lib/fa-num";
import { SpeakButtons } from "@/components/speak";

const LEVELS = ["همه", "A1", "A2", "B1", "B2"] as const;

const LEVEL_STYLE: Record<string, string> = {
  A1: "bg-emerald-50 text-emerald-700",
  A2: "bg-sky-50 text-sky-700",
  B1: "bg-indigo-50 text-indigo-700",
  B2: "bg-violet-50 text-violet-700",
};

function Card({ s, open, onToggle }: { s: SmallTalkItem; open: boolean; onToggle: () => void }) {
  return (
    <div
      onClick={onToggle}
      className={`bg-white rounded-3xl p-4 border shadow-sm card-hover cursor-pointer ${open ? "" : "hover:border-indigo-300"}`}
    >
      <div className="flex items-center gap-2 flex-wrap">
        <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${LEVEL_STYLE[s.level]}`}>{s.level}</span>
        <span className="text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">
          {SMALL_TALK_CAT_ICONS[s.cat]} {s.cat}
        </span>
        <SpeakButtons text={s.qEn} variant="icon" stopPropagation />
        <span className="mr-auto text-[10px] font-black text-slate-400">{open ? "بستن پاسخ ▲" : "دیدن پاسخ ▼"}</span>
      </div>
      <div className="mt-2">
        <div className="font-en font-black text-[15px] text-slate-800" dir="ltr" style={{ textAlign: "left" }}>{s.qEn}</div>
        <div className="text-[12px] text-slate-500 mt-0.5">{s.qFa}</div>
      </div>
      {open ? (
        <div className="mt-2 bg-indigo-50 border border-indigo-100 rounded-2xl p-3">
          <div className="font-en font-bold text-[13px] text-indigo-900" dir="ltr" style={{ textAlign: "left" }}>{s.aEn}</div>
          <div className="text-[12px] text-indigo-700 mt-1">{s.aFa}</div>
        </div>
      ) : (
        <div className="mt-2 text-[11px] text-amber-700 font-black">🗣️ اول خودت جواب بده، بعد روی کارت بزن.</div>
      )}
      {open && s.tip && (
        <div className="mt-2 text-[11px] bg-amber-50 border border-amber-200 rounded-xl p-2 leading-5">💡 {s.tip}</div>
      )}
    </div>
  );
}

export default function SmallTalkPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("همه");
  const [level, setLevel] = useState<string>("همه");
  const [openAll, setOpenAll] = useState(false);
  const [opened, setOpened] = useState<Record<string, boolean>>({});

  const list = useMemo(() => {
    const base = searchSmallTalk(q, cat);
    return level === "همه" ? base : base.filter((s) => s.level === level);
  }, [q, cat, level]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">💬 {faNum(SMALL_TALK.length)} گفت‌وگوی روزمره با پاسخ آماده</h1>
      <p className="text-center text-slate-500 text-sm mt-1 leading-6">
        سؤال‌هایی که واقعاً در مکالمه می‌شنوی، با پاسخ طبیعی و درست. اول خودت جواب بده، بعد پاسخ مدل را ببین.
      </p>

      <div className="mt-5 max-w-xl mx-auto">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="جست‌وجو… مثل family یا «سفر»"
          className="w-full px-5 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow text-sm"
        />
      </div>

      <div className="mt-4 flex gap-2 justify-center flex-wrap text-sm font-black">
        <button onClick={() => setCat("همه")} className={`px-4 py-2 rounded-full border ${cat === "همه" ? "btn-magic text-white" : "bg-white"}`}>
          همه موضوع‌ها
        </button>
        {SMALL_TALK_CATS.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`px-4 py-2 rounded-full border ${cat === c ? "btn-magic text-white" : "bg-white"}`}>
            {SMALL_TALK_CAT_ICONS[c]} {c}
          </button>
        ))}
      </div>

      <div className="mt-3 flex gap-2 justify-center flex-wrap text-xs font-black">
        {LEVELS.map((l) => (
          <button key={l} onClick={() => setLevel(l)} className={`px-3 py-1.5 rounded-full border ${level === l ? "bg-slate-800 text-white border-slate-800" : "bg-white"}`}>
            {l === "همه" ? "همه سطح‌ها" : l}
          </button>
        ))}
        <button
          onClick={() => { setOpenAll((v) => !v); setOpened({}); }}
          className={`px-3 py-1.5 rounded-full border ${openAll ? "bg-amber-500 text-white border-amber-500" : "bg-white"}`}
        >
          {openAll ? "🙈 حالت تمرین" : "👀 نمایش همهٔ پاسخ‌ها"}
        </button>
      </div>

      <div className="mt-4 text-center text-xs text-slate-400 font-bold">{faNum(list.length)} مکالمه</div>

      {list.length === 0 ? (
        <div className="mt-8 text-center bg-white border rounded-3xl p-8">
          <div className="text-5xl">🔍</div>
          <p className="mt-2 font-black">چیزی پیدا نشد</p>
          <p className="text-sm text-slate-500 mt-1">یک موضوع دیگر را انتخاب کن یا واژهٔ دیگری بنویس.</p>
        </div>
      ) : (
        <div className="mt-4 grid sm:grid-cols-2 gap-3">
          {list.map((s) => (
            <Card
              key={s.id}
              s={s}
              open={openAll || Boolean(opened[s.id])}
              onToggle={() => setOpened((o) => ({ ...o, [s.id]: !o[s.id] }))}
            />
          ))}
        </div>
      )}

      <div className="mt-8 bg-white rounded-3xl border shadow p-5 text-center">
        <div className="font-black">قدم بعدی 🚀</div>
        <p className="text-sm text-slate-500 mt-1 leading-6">این سؤال‌ها را با یک هم‌صحبت یا با معلم هوشمند تمرین کن؛ بعد سراغ موقعیت‌های کامل برو.</p>
        <div className="mt-3 flex gap-2 justify-center flex-wrap text-sm font-black">
          <Link href="/tutor" className="px-5 py-2.5 rounded-2xl btn-magic text-white">🤖 تمرین با معلم</Link>
          <Link href="/situations" className="px-5 py-2.5 rounded-2xl bg-indigo-50 text-indigo-700">🗺️ موقعیت‌های واقعی</Link>
          <Link href="/functions" className="px-5 py-2.5 rounded-2xl bg-emerald-50 text-emerald-700">🎭 جمله‌های مؤدبانه</Link>
        </div>
      </div>
    </div>
  );
}
