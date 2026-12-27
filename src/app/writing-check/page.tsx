"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { lintWriting, type LintCat, type LintResult } from "@/lib/writing-lint";
import { useStoredValue, writeStored, readStored } from "@/lib/browser";
import { SpeakButtons } from "@/components/speak";
import { addXP } from "@/lib/client";
import { faNum } from "@/lib/stats";
import { ERROR_LOG_KEY, readErrorLog, upsertErrors } from "@/lib/error-log";

const SAMPLE =
  "I am agree with you about this topic. Yesterday I go to the park with my freind and we was very happy. He don't like football, but he can plays very well. I have 20 years old and i want go to england for learn english. There is two reasons for this: I very like the language and I want that you help me.";

const CAT_STYLE: Record<LintCat, string> = {
  "گرامر": "bg-indigo-50 text-indigo-700 border-indigo-100",
  "واژه و حرف اضافه": "bg-amber-50 text-amber-700 border-amber-100",
  "امل": "bg-rose-50 text-rose-700 border-rose-100",
  "نقطه‌گذاری": "bg-sky-50 text-sky-700 border-sky-100",
  "سبک": "bg-violet-50 text-violet-700 border-violet-100",
};

export default function WritingCheckPage() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<LintResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const bestRaw = useStoredValue("lf_writingcheck_best");
  const best = Number(bestRaw || 0);

  const words = useMemo(() => (text.trim() ? text.trim().split(/\s+/).length : 0), [text]);

  const run = () => {
    const r = lintWriting(text);
    if (!r.corrected) return;
    setResult(r);
    setCopied(false);
    setSaved(false);
    if (r.stats.words >= 3) {
      addXP(3, "writing-check");
      if (r.score > best) writeStored("lf_writingcheck_best", String(r.score));
    }
  };

  const copy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.corrected);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const issueCount = result?.issues.length ?? 0;

  const saveErrors = () => {
    if (!result) return;
    const seeds = result.issues
      .filter((it) => it.right && it.wrong)
      .map((it) => ({ wrong: it.wrong, right: it.right!, note: it.note, cat: it.cat }));
    if (!seeds.length) return;
    const existing = readErrorLog(readStored(ERROR_LOG_KEY));
    const next = upsertErrors(existing, seeds);
    writeStored(ERROR_LOG_KEY, JSON.stringify(next));
    setSaved(true);
    setTimeout(() => setSaved(false), 2400);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🪄 تصحیح‌گر هوشمند نوشته</h1>
      <p className="text-center text-slate-500 text-sm mt-1">
        هر متن انگلیسی بنویس یا پیست کن؛ غلط‌های گرامر، حرف اضافه، املا و نقطه‌گذاری را پیدا می‌کند، توضیح می‌دهد و نسخهٔ درست را می‌سازد
        {best > 0 && <span className="font-black text-indigo-600"> • بهترین امتیاز تو: {faNum(best)} از ۱۰۰</span>}
      </p>

      <div className="mt-5 bg-white rounded-3xl border shadow p-4">
        <textarea
          value={text}
          onChange={(e) => { setText(e.target.value); setResult(null); }}
          rows={7}
          dir="ltr"
          placeholder="Paste or write your English text here..."
          className="w-full px-4 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-en text-[15px] leading-7"
          style={{ textAlign: "left" }}
        />
        <div className="mt-2 flex items-center justify-between flex-wrap gap-2 text-xs font-black text-slate-400">
          <span>{faNum(words)} واژه</span>
          <div className="flex gap-2">
            <button onClick={() => { setText(SAMPLE); setResult(null); }} className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-600">نمونه را امتحان کن 🧪</button>
            <button onClick={() => { setText(""); setResult(null); }} className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-600">پاک کردن 🧹</button>
          </div>
        </div>
        <button
          onClick={run}
          disabled={words < 2}
          className={`mt-3 w-full py-3 rounded-2xl font-black ${words < 2 ? "bg-slate-100 text-slate-400" : "btn-magic text-white"}`}
        >
          {words < 2 ? "حداقل ۲ واژه بنویس" : "بررسی و تصحیح کن ✨"}
        </button>
      </div>

      {result && (
        <>
          <div className="mt-4 bg-white rounded-3xl border shadow p-5">
            <div className="flex items-center gap-4 flex-wrap">
              <div className={`w-20 h-20 rounded-full flex items-center justify-center text-2xl font-black text-white ${result.score >= 85 ? "bg-emerald-500" : result.score >= 60 ? "bg-amber-500" : "bg-rose-500"}`}>
                {faNum(result.score)}
              </div>
              <div className="flex-1 min-w-[200px]">
                <div className="font-black text-lg">
                  {issueCount === 0
                    ? "🏆 آفرین! غلط واضحی پیدا نکردم"
                    : result.score >= 85
                      ? "🌟 عالی بود، فقط چند نکتهٔ کوچک"
                      : result.score >= 60
                        ? "💪 قابل قبول است، چند اصلاح مهم دارد"
                        : "📚 جای تمرین زیاد دارد — با اصلاح‌ها شروع کن"}
                </div>
                <div className="text-[12px] text-slate-500 mt-1">
                  {faNum(result.issues.length)} نکته پیدا شد • {faNum(result.stats.words)} واژه • {faNum(result.stats.sentences)} جمله • میانگین {faNum(result.stats.avg)} واژه در هر جمله
                </div>
                <div className="mt-2 flex gap-1.5 flex-wrap text-[10px] font-black">
                  <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-600">واژه‌های یکتا: {faNum(result.stats.unique)}</span>
                  {result.stats.connectors.length > 0 && (
                    <span className="px-2 py-1 rounded-full bg-emerald-50 text-emerald-700">پیوندها: {result.stats.connectors.slice(0, 4).join(" · ")}</span>
                  )}
                  {result.stats.longSentences > 0 && (
                    <span className="px-2 py-1 rounded-full bg-rose-50 text-rose-600">{faNum(result.stats.longSentences)} جملهٔ بلند</span>
                  )}
                  {result.stats.persian > 0 && (
                    <span className="px-2 py-1 rounded-full bg-amber-50 text-amber-700">{faNum(result.stats.persian)} بخش فارسی</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {result.issues.length > 0 && (
            <div className="mt-4 bg-white rounded-3xl border shadow p-5">
              <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                <div className="font-black">🔎 نکته‌های تصحیح</div>
                <button type="button" onClick={saveErrors} className="px-3 py-1.5 rounded-xl bg-rose-50 text-rose-700 text-xs font-black">
                  {saved ? "✓ ذخیره شد" : "📓 ذخیره در دفتر اشتباهات"}
                </button>
              </div>
              <div className="space-y-2.5">
                {result.issues.map((it, idx) => (
                  <div key={idx} className="rounded-2xl border border-slate-100 bg-slate-50/60 p-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${CAT_STYLE[it.cat]}`}>{it.cat}</span>
                      <span className="w-5 h-5 rounded-lg bg-white border text-[10px] font-black grid place-items-center text-slate-400">{faNum(idx + 1)}</span>
                    </div>
                    {it.right && (
                      <div className="mt-2 flex items-center gap-2 flex-wrap text-[15px] font-black font-en" dir="ltr" style={{ textAlign: "left" }}>
                        <span className="text-rose-500 line-through">{it.wrong}</span>
                        <span className="text-slate-300">→</span>
                        <span className="text-emerald-600">{it.right}</span>
                      </div>
                    )}
                    {!it.right && (
                      <div className="mt-2 font-en text-[14px] font-black text-slate-700" dir="ltr" style={{ textAlign: "left" }}>{it.wrong}</div>
                    )}
                    <div className="mt-1.5 text-[12.5px] leading-6 text-slate-600">{it.note}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-4 bg-white rounded-3xl border shadow p-5">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="font-black">✅ نسخهٔ اصلاح‌شده</div>
              <div className="flex gap-2">
                <button onClick={copy} className="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-black">{copied ? "کپی شد ✓" : "کپی 📋"}</button>
                <SpeakButtons text={result.corrected} usLabel="🇺🇸 بخوان" gbLabel="🇬🇧 بخوان" />
              </div>
            </div>
            <div className="mt-3 rounded-2xl bg-emerald-50 border border-emerald-200 p-3 font-en text-[14px] leading-7 whitespace-pre-wrap" dir="ltr" style={{ textAlign: "left" }}>
              {result.corrected}
            </div>
            <div className="mt-3 flex gap-2 flex-wrap">
              <button onClick={run} className="px-5 py-2.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-black">دوباره بررسی کن ↻</button>
              <button onClick={() => { setText(result.corrected); setResult(null); }} className="px-5 py-2.5 rounded-xl bg-white border text-xs font-black">نسخهٔ درست را ویرایش کن ✏️</button>
              <Link href="/writing" className="px-5 py-2.5 rounded-xl btn-magic text-white text-xs font-black">تمرین نوشتن با موضوع ✍️</Link>
            </div>
          </div>
        </>
      )}

      <div className="mt-6 rounded-3xl bg-indigo-50 border border-indigo-100 p-5 text-[13px] leading-7">
        <div className="font-black mb-1">🧠 چطور خودت نوشته‌ات را ویرایش کنی؟</div>
        <ol className="list-decimal pr-5 space-y-1">
          <li>اول <b>معنی و ترتیب جمله‌ها</b> را بخوان؛ بعد سراغ گرامر برو.</li>
          <li>دنبال سه چیز بگرد: <span className="font-en" dir="ltr">فعل درست (زمان و سوم‌شخص)</span>، <span className="font-en" dir="ltr">حرف اضافه</span>، <span className="font-en" dir="ltr">a/an/the</span>.</li>
          <li>آخر سر همهٔ جمله‌ها را بلند بخوان؛ هر جا نفس‌ت برید، آن جمله را کوتاه‌تر کن.</li>
        </ol>
        <div className="mt-2 text-slate-500">این ابزار قاعده‌محور است و جای معلم انسانی را نمی‌گیرد؛ برای معنی، لحن و جمله‌سازی، با معلم هوشمند حرف بزن.</div>
      </div>

      <div className="mt-6 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/error-log" className="px-6 py-3 rounded-2xl bg-white border font-black">📓 دفتر اشتباهاتم</Link>
        <Link href="/mistakes" className="px-6 py-3 rounded-2xl bg-white border font-black">🚫 اشتباه‌های رایج</Link>
        <Link href="/grammar" className="px-6 py-3 rounded-2xl bg-white border font-black">🧠 مرجع گرامر</Link>
        <Link href="/tips" className="px-6 py-3 rounded-2xl bg-white border font-black">💡 نکته‌های طلایی</Link>
        <Link href="/tutor" className="px-6 py-3 rounded-2xl bg-white border font-black">از معلم بپرس 🦉</Link>
      </div>
    </div>
  );
}
