"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import type { WorksheetSource } from "@/lib/practice-data";
import {
  SHEET_KINDS,
  buildSheet,
  faLetter,
  type FillSheet,
  type MatchSheet,
  type Sheet,
  type SheetKind,
  type TraceSheet,
} from "@/lib/worksheets";
import { seededPick } from "@/lib/advanced";

const COUNTS = [6, 8, 10];

function SheetView({ sheet }: { sheet: Sheet }) {
  if (sheet.kind === "trace") return <TraceView sheet={sheet} />;
  if (sheet.kind === "match") return <MatchView sheet={sheet} />;
  if (sheet.kind === "fill") return <FillView sheet={sheet} />;
  return (
    <section className="ws-sheet">
      <h2>🎧 دیکته — والدین یا معلم جمله را بلند می‌خواند</h2>
      <p className="ws-note">جملهٔ انگلیسی را دو بار شمرده بخوان؛ کودک روی خط می‌نویسد. ترجمهٔ فارسی فقط راهنمای معنی است.</p>
      {sheet.items.map((it, i) => (
        <div key={i} className="ws-dict-item">
          <span className="ws-num">{i + 1}.</span>
          <div className="ws-dict-body">
            <div className="ws-dict-fa">💬 {it.fa}</div>
            <div className="ws-dict-line" />
          </div>
        </div>
      ))}
    </section>
  );
}

function TraceView({ sheet }: { sheet: TraceSheet }) {
  return (
    <section className="ws-sheet">
      <h2>✍️ رونویسی و تمرین نوشتن</h2>
      <p className="ws-note">کلمهٔ خاکستری را با مداد روی خط بنویس، بعد خودت یک بار دیگر بنویس.</p>
      {sheet.items.map((w, i) => (
        <div key={i} className="ws-trace-row">
          <div className="ws-word-info">
            <span>{w.emoji}</span>
            <span>{w.fa}</span>
          </div>
          <div className="ws-trace-lines">
            <span className="ws-trace">{w.en}</span>
            <span className="ws-trace">{w.en}</span>
            <span className="ws-line" />
          </div>
        </div>
      ))}
    </section>
  );
}

function MatchView({ sheet }: { sheet: MatchSheet }) {
  return (
    <section className="ws-sheet">
      <h2>🔗 وصل‌کردن — انگلیسی را به فارسی وصل کن</h2>
      <p className="ws-note">حرف معنی فارسی را کنار کلمهٔ انگلیسی بنویس.</p>
      <div className="ws-match">
        <div className="ws-match-col">
          {sheet.en.map((w, i) => (
            <div key={w.en} className="ws-match-item">
              <span className="ws-num">{i + 1}.</span>
              <span className="ws-en">{w.en}</span>
              <span className="ws-blank">( &nbsp;&nbsp; )</span>
            </div>
          ))}
        </div>
        <div className="ws-match-col">
          {sheet.fa.map((w, i) => (
            <div key={w.en} className="ws-match-item">
              <span className="ws-num">{faLetter(i)}</span>
              <span>{w.fa}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FillView({ sheet }: { sheet: FillSheet }) {
  return (
    <section className="ws-sheet">
      <h2>🧩 جای خالی را با کلمهٔ درست پر کن</h2>
      <p className="ws-note">از واژه‌های داخل کادر استفاده کن؛ هر کلمه فقط یک بار.</p>
      <div className="ws-bank">
        {sheet.bank.map((b) => (
          <span key={b}>{b}</span>
        ))}
      </div>
      {sheet.items.map((it, i) => (
        <div key={i} className="ws-fill-item">
          <span className="ws-num">{i + 1}.</span>
          <span className="ws-en">{it.sentence}</span>
        </div>
      ))}
    </section>
  );
}

function KeyView({ sheets }: { sheets: Sheet[] }) {
  const withKey = sheets.filter((s) => s.kind !== "trace");
  if (!withKey.length) return null;
  return (
    <section className="ws-key">
      <h2>🔑 پاسخ‌نامه (برای والدین / معلم)</h2>
      {sheets.map((sheet, si) => {
        if (sheet.kind === "trace") return null;
        if (sheet.kind === "match") {
          return (
            <div key={si} className="ws-key-block">
              <div className="ws-key-title">🔗 وصل‌کردن:</div>
              <div className="ws-key-grid">
                {sheet.en.map((w, i) => {
                  const fi = sheet.fa.findIndex((f) => f.en === w.en);
                  return (
                    <span key={w.en}>
                      {i + 1}. {w.en} = {faLetter(fi)}) {w.fa}
                    </span>
                  );
                })}
              </div>
            </div>
          );
        }
        if (sheet.kind === "fill") {
          return (
            <div key={si} className="ws-key-block">
              <div className="ws-key-title">🧩 جای خالی:</div>
              <div className="ws-key-grid">
                {sheet.items.map((it, i) => (
                  <span key={i}>
                    {i + 1}. {it.answer} — {it.fa}
                  </span>
                ))}
              </div>
            </div>
          );
        }
        return (
          <div key={si} className="ws-key-block">
            <div className="ws-key-title">🎧 دیکته:</div>
            <div className="ws-key-grid">
              {sheet.items.map((it, i) => (
                <span key={i}>
                  {i + 1}. {it.sentence}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default function WorksheetsClient({ WORKSHEET_SOURCES, WORKSHEET_BOOK_SOURCES, WORKSHEET_PACK_SOURCES }: { WORKSHEET_SOURCES: WorksheetSource[]; WORKSHEET_BOOK_SOURCES: WorksheetSource[]; WORKSHEET_PACK_SOURCES: WorksheetSource[] }) {
  const [sourceId, setSourceId] = useState(WORKSHEET_SOURCES[0].id);
  const [count, setCount] = useState(8);
  const [seed, setSeed] = useState(1);
  const [includeKey, setIncludeKey] = useState(true);
  const [kinds, setKinds] = useState<Record<SheetKind, boolean>>({
    trace: true,
    match: true,
    fill: true,
    dictation: true,
  });

  const source = WORKSHEET_SOURCES.find((s) => s.id === sourceId) ?? WORKSHEET_SOURCES[0];
  const activeKinds = SHEET_KINDS.filter((k) => kinds[k.id]);

  const sheets = useMemo<Sheet[]>(() => {
    const seedStr = `${source.id}-${seed}`;
    const picked = seededPick(source.words, Math.min(count, source.words.length), `${seedStr}-set`);
    return activeKinds.map((k) => {
      const n = k.id === "fill" || k.id === "dictation" ? Math.min(count, 8) : count;
      return buildSheet(k.id, picked, seedStr, n);
    });
  }, [source, count, seed, activeKinds]);

  const toggleKind = (id: SheetKind) =>
    setKinds((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="no-print">
        <h1 className="text-3xl font-black text-center">🖨️ کاربرگ چاپی</h1>
        <p className="text-center text-slate-500 text-sm mt-1">
          از هر درس کتاب یا هر بستهٔ واژه‌نامه، یک کاربرگ A4 آمادهٔ چاپ بساز — رونویسی، وصل‌کردن، جای خالی و دیکته + پاسخ‌نامه
        </p>

        <div className="mt-6 bg-white rounded-3xl border shadow p-5 md:p-6">
          <label htmlFor="ws-source" className="font-black text-sm block mb-2">📚 منبع واژه‌ها</label>
          <select
            id="ws-source"
            value={sourceId}
            onChange={(e) => setSourceId(e.target.value)}
            className="w-full px-4 py-3 rounded-2xl border-2 border-indigo-100 bg-white font-bold text-sm outline-none focus:border-indigo-400"
          >
            <optgroup label="📘 کتاب‌های Family and Friends (۹۰ درس)">
              {WORKSHEET_BOOK_SOURCES.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </optgroup>
            <optgroup label="🗂️ واژه‌نامهٔ موضوعی (۲۴ بسته)">
              {WORKSHEET_PACK_SOURCES.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </optgroup>
          </select>

          <div className="mt-5 font-black text-sm mb-2">🔢 تعداد واژه‌ها</div>
          <div className="flex gap-2 flex-wrap text-sm font-black">
            {COUNTS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCount(c)}
                className={`px-4 py-2 rounded-full border ${count === c ? "bg-indigo-600 text-white" : "bg-white"}`}
              >
                {c.toLocaleString("fa-IR")} واژه
              </button>
            ))}
          </div>

          <div className="mt-5 font-black text-sm mb-2">🧩 بخش‌های کاربرگ</div>
          <div className="grid sm:grid-cols-2 gap-2">
            {SHEET_KINDS.map((k) => {
              const on = kinds[k.id];
              return (
                <button
                  key={k.id}
                  type="button"
                  onClick={() => toggleKind(k.id)}
                  aria-pressed={on}
                  className={`flex items-start gap-2 text-right p-3 rounded-2xl border-2 transition ${on ? "border-indigo-300 bg-indigo-50" : "border-slate-200 bg-white opacity-70"}`}
                >
                  <span className={`w-6 h-6 rounded-lg grid place-items-center text-xs shrink-0 ${on ? "bg-indigo-600 text-white" : "bg-slate-200 text-slate-500"}`}>{on ? "✓" : ""}</span>
                  <span>
                    <span className="block text-sm font-black">{k.emoji} {k.label}</span>
                    <span className="block text-[11px] text-slate-500 leading-5">{k.hint}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <label className="mt-4 flex items-center gap-2 text-sm font-black cursor-pointer">
            <input type="checkbox" checked={includeKey} onChange={(e) => setIncludeKey(e.target.checked)} className="w-4 h-4 accent-indigo-600" />
            🔑 پاسخ‌نامه در صفحهٔ جداگانه چاپ شود
          </label>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSeed(Date.now())}
              className="px-5 py-3 rounded-2xl bg-white border-2 border-indigo-100 font-black text-sm hover:border-indigo-400"
            >
              🎲 ترکیب تازه
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              disabled={!activeKinds.length}
              className="px-6 py-3 rounded-2xl btn-magic text-white font-black text-sm disabled:opacity-40"
            >
              🖨️ چاپ / ذخیرهٔ PDF
            </button>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 leading-5">
            نوک: در پنجرهٔ چاپ، کاغذ A4 و گزینهٔ «Save as PDF» را انتخاب کن تا فایل برای اشتراک در واتس‌اپ/تلگرام بسازی.
            {!activeKinds.length && " حداقل یک بخش را انتخاب کن."}
          </p>
        </div>
      </div>

      <div className="ws-page mt-6">
        <div className="ws-head">
          <div>
            <div className="ws-title">📝 کاربرگ زبان انگلیسی</div>
            <div className="ws-sub">{source.emoji} {source.short}</div>
          </div>
          <div className="ws-meta">
            نام: .....................
            <br />
            تاریخ: .....................
          </div>
        </div>

        {!activeKinds.length && (
          <p className="ws-note">هنوز بخشی انتخاب نکرده‌ای — از کادر بالا یکی را روشن کن.</p>
        )}

        {sheets.map((sheet, i) => (
          <SheetView key={`${sheet.kind}-${i}`} sheet={sheet} />
        ))}

        {includeKey && <KeyView sheets={sheets} />}
      </div>

      <div className="no-print mt-6 flex gap-2 justify-center flex-wrap text-sm font-black">
        <Link href="/daily" className="px-5 py-2.5 rounded-2xl bg-white border">🗓️ مأموریت روزانه</Link>
        <Link href="/dictation" className="px-5 py-2.5 rounded-2xl bg-white border">🎧 تمرین دیکته</Link>
        <Link href="/translate" className="px-5 py-2.5 rounded-2xl bg-white border">🔁 تمرین ترجمه</Link>
      </div>
    </div>
  );
}
