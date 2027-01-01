"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { diffWords } from "@/lib/dictation";
import { DiffTokens } from "@/components/sentence-diff";
import { SpeakButtons } from "@/components/speak";
import { addXP } from "@/lib/client";
import { useStoredValue, writeStored } from "@/lib/browser";
import { faNum } from "@/lib/stats";
import {
  dueErrors, errorMatches, gradeError, readErrorLog, upsertErrors,
  ERROR_LOG_KEY, type ErrorEntry, type ErrorSeed,
} from "@/lib/error-log";

const CATS = ["گرامر", "واژه و حرف اضافه", "امل", "نقطه‌گذاری", "سبک", "واژگان"];

export default function ErrorLogPage() {
  const [wrong, setWrong] = useState("");
  const [right, setRight] = useState("");
  const [note, setNote] = useState("");
  const [cat, setCat] = useState(CATS[0]);
  const [mode, setMode] = useState<"list" | "review">("list");
  const [typed, setTyped] = useState("");
  const [checked, setChecked] = useState(false);
  const [msg, setMsg] = useState("");
  const [lastGraded, setLastGraded] = useState<{ ok: boolean; entry: ErrorEntry } | null>(null);
  const [reviewId, setReviewId] = useState<string | null>(null);

  const raw = useStoredValue(ERROR_LOG_KEY);
  const entries = useMemo(() => readErrorLog(raw), [raw]);
  const due = useMemo(() => dueErrors(entries), [entries]);
  const dueIds = useMemo(() => new Set(due.map((e) => e.id)), [due]);
  const masteredCount = entries.filter((e) => e.mastered).length;
  // وقتی جواب ثبت شد، همان مورد را نشان بده تا با به‌روز شدن صف، سؤال زیر دست کاربر عوض نشود.
  const current = checked && lastGraded
    ? lastGraded.entry
    : (reviewId ? entries.find((e) => e.id === reviewId) ?? due[0] ?? null : due[0] ?? null);
  const ok = current ? errorMatches(typed, current) : false;
  const diff = current && checked ? diffWords(current.right, typed) : null;

  const save = (seeds: ErrorSeed[], feedback: string) => {
    const next = upsertErrors(entries, seeds);
    writeStored(ERROR_LOG_KEY, JSON.stringify(next));
    setMsg(feedback);
  };

  const add = () => {
    if (!wrong.trim() || !right.trim()) return;
    save([{ wrong, right, note, cat }], "✅ اشتباه در دفتر تو ثبت شد و از امروز در نوبت مرور است.");
    setWrong(""); setRight(""); setNote("");
  };

  const remove = (e: ErrorEntry) => {
    writeStored(ERROR_LOG_KEY, JSON.stringify(entries.filter((x) => x.id !== e.id)));
    setMsg("🗑️ مورد حذف شد.");
  };

  const masterNow = (e: ErrorEntry) => {
    const next = entries.map((x) => x.id === e.id ? { ...x, mastered: true, box: 3, reviews: x.reviews + 1 } : x);
    writeStored(ERROR_LOG_KEY, JSON.stringify(next));
    addXP(3, "errorlog");
    setMsg("🎉 به‌عنوان «تسلط یافته» علامت خورد (+۳ XP).");
  };

  const grade = () => {
    if (!current || checked) return;
    setChecked(true);
    setLastGraded({ ok, entry: current });
    const updated = entries.map((e) => e.id === current.id ? gradeError(e, ok) : e);
    writeStored(ERROR_LOG_KEY, JSON.stringify(updated));
    if (ok) addXP(4, "errorlog");
  };

  const nextReview = () => {
    setTyped(""); setChecked(false); setLastGraded(null); setReviewId(null);
    if (!due.length) setMode("list");
  };

  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      <div className="rounded-3xl bg-gradient-to-l from-rose-600 via-pink-600 to-indigo-600 text-white p-6 sm:p-8 shadow-xl">
        <div className="text-xs font-black opacity-80 mb-2">یادگیری از اشتباه • مرور فاصله‌دار</div>
        <h1 className="text-2xl sm:text-3xl font-black">📓 دفتر اشتباهات من</h1>
        <p className="mt-2 text-sm sm:text-base opacity-95 leading-relaxed">
          اشتباه‌هایی را که در نوشته‌ات پیدا می‌کنی اینجا ذخیره کن تا دوباره تکرار نشوند. هر بار درست پاسخ بدهی، فاصلهٔ مرورِ آن مورد طولانی‌تر می‌شود؛ بعد از ۴ بار درست، «تسلط یافته» می‌شود.
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-black">
          <span className="px-3 py-1.5 rounded-xl bg-white/20">کل موارد: {faNum(entries.length)}</span>
          <span className="px-3 py-1.5 rounded-xl bg-white/20">امروز برای مرور: {faNum(due.length)}</span>
          <span className="px-3 py-1.5 rounded-xl bg-white/20">تسلط یافته: {faNum(masteredCount)}</span>
          <span className="px-3 py-1.5 rounded-xl bg-white/20">هر مرور درست: +۴ XP</span>
        </div>
      </div>

      {msg && <div className="mt-4 rounded-2xl bg-emerald-50 border border-emerald-200 p-3 text-sm font-bold text-emerald-800">{msg}</div>}

      <div className="mt-6 flex flex-wrap gap-2">
        <button type="button" onClick={() => { setMode("list"); setChecked(false); setTyped(""); }} className={`px-4 py-2.5 rounded-xl text-xs font-black ${mode === "list" ? "bg-indigo-600 text-white" : "bg-white border text-slate-600"}`}>📋 فهرست اشتباه‌ها</button>
        <button type="button" onClick={() => { setReviewId(null); setMode("review"); setChecked(false); setTyped(""); setLastGraded(null); }} className={`px-4 py-2.5 rounded-xl text-xs font-black ${mode === "review" ? "bg-indigo-600 text-white" : "bg-white border text-slate-600"}`}>🔁 مرور امروز ({faNum(due.length)})</button>
        <Link href="/writing-check" className="px-4 py-2.5 rounded-xl bg-rose-50 text-rose-700 text-xs font-black">🪄 اضافه‌کردن خودکار از تصحیح‌گر ←</Link>
      </div>

      {mode === "review" && (
        <div className="mt-5 bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-sm">
          {!current ? (
            lastGraded ? (
              <div className="text-center py-6">
                <div className="text-5xl">{lastGraded.ok ? "🎉" : "✏️"}</div>
                <h2 className="text-xl font-black mt-3">{lastGraded.ok ? "درست است! فاصلهٔ مرور بعدی طولانی‌تر شد" : "هنوز نیاز به تمرین دارد؛ فردا دوباره می‌بینمت"}</h2>
                <div className="mt-3 font-en text-sm font-black text-emerald-700" dir="ltr" style={{ textAlign: "left" }}>{lastGraded.entry.right}</div>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <button type="button" onClick={() => { setMode("list"); setLastGraded(null); }} className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-black">📋 بازگشت به فهرست</button>
                  <Link href="/writing-check" className="px-5 py-2.5 rounded-xl bg-rose-50 text-rose-700 text-xs font-black">🪄 متن تازه تصحیح کن</Link>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="text-5xl">🎉</div>
                <h2 className="text-xl font-black mt-3">امروز موردی برای مرور نداری</h2>
                <p className="text-sm text-slate-500 mt-2">یک اشتباه تازه از تصحیح‌گر ذخیره کن یا فردا برگرد.</p>
                <Link href="/writing-check" className="inline-block mt-4 px-5 py-2.5 rounded-xl btn-magic text-white text-xs font-black">🪄 متنی را تصحیح کن</Link>
              </div>
            )
          ) : (
            <>
              <div className="flex items-center justify-between flex-wrap gap-2 text-xs font-black">
                <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-700">{current.cat} • جعبه {faNum(current.box + 1)} / ۴</span>
                <span className="text-slate-400">{faNum(current.reviews)} مرور تاکنون</span>
              </div>
              <div className="mt-4 rounded-2xl bg-rose-50 border border-rose-200 p-4">
                <div className="text-xs font-black text-rose-600">جملهٔ غلط را درست بنویس:</div>
                <div className="mt-1.5 font-en text-base font-black text-slate-800" dir="ltr" style={{ textAlign: "left" }}>{current.wrong}</div>
              </div>
              <div className="mt-4">
                <input
                  value={typed}
                  onChange={(e) => { setTyped(e.target.value); setChecked(false); }}
                  onKeyDown={(e) => { if (e.key === "Enter" && !checked) grade(); }}
                  disabled={checked}
                  dir="ltr"
                  placeholder="Write the corrected sentence..."
                  className="w-full px-4 py-3 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-en text-[15px]"
                  style={{ textAlign: "left" }}
                />
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" onClick={grade} disabled={checked || !typed.trim()} className={`px-5 py-2.5 rounded-xl text-xs font-black ${checked || !typed.trim() ? "bg-slate-100 text-slate-400" : "btn-magic text-white"}`}>بررسی کن ✓</button>
                {checked && <button type="button" onClick={nextReview} className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-black">{due.length > 1 ? "مورد بعدی ←" : "پایان مرور ✓"}</button>}
              </div>
              {checked && (
                <div className={`mt-4 rounded-2xl border p-4 ${ok ? "bg-emerald-50 border-emerald-200" : "bg-amber-50 border-amber-200"}`}>
                  <div className="font-black text-sm">{ok ? "🎉 درست است! فاصلهٔ مرور بعدی طولانی‌تر شد" : "✏️ هنوز نیاز به تمرین دارد؛ فردا دوباره می‌بینمت"}</div>
                  {!ok && diff && <div className="mt-3"><DiffTokens tokens={diff.tokens} /></div>}
                  <div className="mt-2 text-xs font-black text-slate-500">پاسخ درست:</div>
                  <div className="mt-1 font-en text-[15px] font-black text-emerald-800" dir="ltr" style={{ textAlign: "left" }}>{current.right}</div>
                  {current.note && <div className="mt-2 text-[12.5px] leading-6 text-slate-600">{current.note}</div>}
                  <div className="mt-2"><SpeakButtons text={current.right} variant="plain" /></div>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {mode === "list" && (
        <>
          <div className="mt-5 bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
            <div className="font-black mb-3">➕ ثبت اشتباهٔ تازه</div>
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-black text-slate-500 block mb-1">جملهٔ غلط</label>
                <input value={wrong} onChange={(e) => setWrong(e.target.value)} dir="ltr" placeholder="I am agree with you."
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 font-en text-sm" style={{ textAlign: "left" }} />
              </div>
              <div>
                <label className="text-xs font-black text-slate-500 block mb-1">شکل درست</label>
                <input value={right} onChange={(e) => setRight(e.target.value)} dir="ltr" placeholder="I agree with you."
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 font-en text-sm" style={{ textAlign: "left" }} />
              </div>
            </div>
            <div className="mt-3 grid sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-black text-slate-500 block mb-1">دسته</label>
                <select value={cat} onChange={(e) => setCat(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white">
                  {CATS.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-black text-slate-500 block mb-1">یادداشت (اختیاری)</label>
                <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="چرا غلط بود؟" className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm" />
              </div>
            </div>
            <button type="button" onClick={add} disabled={!wrong.trim() || !right.trim()} className={`mt-3 px-5 py-2.5 rounded-xl text-xs font-black ${!wrong.trim() || !right.trim() ? "bg-slate-100 text-slate-400" : "btn-magic text-white"}`}>ذخیره در دفتر 📓</button>
          </div>

          <div className="mt-5 space-y-2.5">
            {!entries.length && (
              <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center text-sm text-slate-500">
                هنوز اشتباهی ثبت نشده است. یک متن در <Link href="/writing-check" className="text-indigo-600 font-black">تصحیح‌گر</Link> بنویس و اشتباه‌هایش را با یک کلیک وارد دفتر کن.
              </div>
            )}
            {entries.map((e) => {
              const dueNow = dueIds.has(e.id);
              return (
                <div key={e.id} className={`rounded-2xl border p-4 ${e.mastered ? "bg-emerald-50/50 border-emerald-200" : dueNow ? "bg-white border-rose-200" : "bg-white border-slate-200"}`}>
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${e.mastered ? "bg-emerald-100 text-emerald-800" : dueNow ? "bg-rose-100 text-rose-700" : "bg-amber-100 text-amber-800"}`}>
                      {e.mastered ? "✓ تسلط یافته" : dueNow ? "آمادهٔ مرور" : "در انتظار مرور"}
                    </span>
                    <span className="text-[11px] font-black text-slate-400">{e.cat} • جعبه {faNum(e.box + 1)} / ۴ • {faNum(e.reviews)} مرور</span>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-2 font-en text-sm font-black" dir="ltr" style={{ textAlign: "left" }}>
                    <span className="text-rose-500 line-through">{e.wrong}</span>
                    <span className="text-slate-300">→</span>
                    <span className="text-emerald-600">{e.right}</span>
                  </div>
                  {e.note && <div className="mt-1 text-[12px] text-slate-600">{e.note}</div>}
                  <div className="mt-2 flex flex-wrap gap-2">
                    <button type="button" onClick={() => { setReviewId(e.id); setMode("review"); setChecked(false); setTyped(""); setLastGraded(null); }} className="px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 text-[11px] font-black">🔁 مرور کن</button>
                    {!e.mastered && <button type="button" onClick={() => masterNow(e)} className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 text-[11px] font-black">✓ بلدم</button>}
                    <button type="button" onClick={() => remove(e)} className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-500 text-[11px] font-black">🗑️ حذف</button>
                    <SpeakButtons text={e.right} variant="plain" />
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      <div className="mt-6 rounded-3xl bg-rose-50 border border-rose-100 p-5 text-[13px] leading-7">
        <div className="font-black mb-1">💡 دفتر اشتباهات چگونه کار می‌کند؟</div>
        <p>هر اشتباه در یک «جعبهٔ لایتنر» قرار می‌گیرد. پاسخ درست، آن را به جعبهٔ بعدی می‌فرستد و مرورِ بعدی ۱، ۲، ۴ و ۷ روز بعد انجام می‌شود؛ پاسخِ غلط آن را به جعبهٔ اول بازمی‌گرداند. همین تکرارِ هدفمند است که اشتباه‌های رایج را ریشه‌کن می‌کند.</p>
      </div>

      <div className="mt-6 text-center flex gap-2 justify-center flex-wrap">
        <Link href="/writing-check" className="px-6 py-3 rounded-2xl bg-white border font-black">🪄 تصحیح‌گر نوشته</Link>
        <Link href="/mistakes" className="px-6 py-3 rounded-2xl bg-white border font-black">🚫 اشتباه‌های رایج</Link>
        <Link href="/tutor" className="px-6 py-3 rounded-2xl bg-white border font-black">از معلم بپرس 🦉</Link>
      </div>
    </main>
  );
}
