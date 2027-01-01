"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import type { StudyTip } from "@/lib/study-tips";
import { dailySeed, seededPick } from "@/lib/advanced";
import { useClientValue } from "@/lib/browser";
import { faNum } from "@/lib/fa-num";
import { tipLevelOf, TIP_LEVELS, type TipLevel } from "@/lib/tips-level-map";

type Props = {
  tips: StudyTip[];
  cats: readonly string[];
};

export default function TipsClient({ tips, cats }: Props) {
  const [cat, setCat] = useState<string>("همه");
  const [q, setQ] = useState("");
  const [lvl, setLvl] = useState<TipLevel>("همه");
  // تاریخ امروز فقط بعد از hydration خوانده می‌شود تا صفحهٔ استاتیک با روز جدید ناهم‌خوانی نداشته باشد.
  const todaySeed = useClientValue(() => dailySeed(), "");
  const today = useMemo(() => {
    const list = seededPick(tips, 1, todaySeed + "-tip-all");
    return list[0] ?? tips[0];
  }, [tips, todaySeed]);
  const list = tips.filter(
    (t) =>
      (cat === "همه" || t.cat === cat) &&
      (lvl === "همه" || tipLevelOf(t) === lvl) &&
      (!q.trim() || (t.t + t.d + t.cat).includes(q.trim())),
  );
  const levelCount = (k: TipLevel) => (k === "همه" ? tips.length : tips.filter((t) => tipLevelOf(t) === k).length);
  const countOf = (c: string) => tips.filter((t) => t.cat === c).length;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">💡 {faNum(tips.length)} نکته طلایی یادگیری زبان</h1>
      <p className="text-center text-slate-500 text-sm mt-1">از صفر تا صد، بدون تکرار: مکالمه، شنیداری، واژه، خواندن، نوشتن، گرامر، تلفظ، آزمون، فرهنگ، انگلیسی کاری، کودکان، فعل عبارتی، حافظه و غوطه‌وری، راهبرد شنیداری و گفتاری، راهبرد آزمون، راهبرد واژگان و منطق گرامر — روزی یکی را اجرا کن!</p>

      <div className="mt-5 max-w-2xl mx-auto rounded-3xl btn-magic text-white p-5 flex gap-3 items-center">
        <span className="text-4xl">{today.e}</span>
        <div><div className="text-xs font-black opacity-80">🌟 نکته امروز • {today.cat}</div><div className="font-black">{today.t}</div><div className="text-[13px] opacity-90 leading-6 mt-0.5">{today.d}</div></div>
      </div>

      <div className="mt-5 max-w-2xl mx-auto flex gap-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="جست‌وجو در نکته‌ها... مثل تلفظ یا لایتنر" className="flex-1 px-5 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow text-sm" />
      </div>
      <div className="mt-3 flex gap-2 justify-center flex-wrap text-sm font-black">
        <button onClick={() => setCat("همه")} className={`px-4 py-2 rounded-full border ${cat === "همه" ? "btn-magic text-white" : "bg-white"}`}>همه ({tips.length})</button>
        {cats.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`px-4 py-2 rounded-full border ${cat === c ? "btn-magic text-white" : "bg-white"}`}>{c} ({faNum(countOf(c))})</button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2 justify-center">
        {TIP_LEVELS.map((l) => (
          <button key={l.key} onClick={() => setLvl(l.key)} className={`px-4 py-2 rounded-full border text-xs font-black ${lvl === l.key ? "bg-indigo-600 text-white" : "bg-white text-slate-600"}`}>
            {l.fa} ({faNum(levelCount(l.key))})
          </button>
        ))}
      </div>

      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {list.map((t, i) => (
          <div key={i} className="bg-white rounded-3xl p-5 border shadow card-hover">
            <div className="flex items-center gap-2"><span className="text-3xl">{t.e}</span><span className="text-[10px] font-black bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full">{t.cat}</span></div>
            <div className="mt-2 font-black">{t.t}</div>
            <div className="text-[13px] text-slate-500 leading-6 mt-1">{t.d}</div>
          </div>
        ))}
      </div>
      {list.length === 0 && <p className="text-center text-slate-400 font-bold mt-8">نکته‌ای پیدا نشد 🔍</p>}

      <div className="mt-8 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/strategies" className="px-6 py-3 rounded-2xl btn-magic text-white font-black">🎯 ۱۰۰ راهبرد یادگیری</Link>
        <Link href="/journey" className="px-6 py-3 rounded-2xl bg-white border font-black">🧭 مسیر کامل صفر تا صد (A1 تا C2)</Link>
        <Link href="/roadmap" className="px-6 py-3 rounded-2xl bg-white border font-black">🗺️ نقشه راه</Link>
        <Link href="/tutor" className="px-6 py-3 rounded-2xl bg-white border font-black">از معلم بپرس 🦉</Link>
        <Link href="/pronunciation" className="px-6 py-3 rounded-2xl bg-white border font-black">🔊 تلفظ کامل</Link>
      </div>
    </div>
  );
}
