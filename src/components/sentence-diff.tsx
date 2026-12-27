"use client";
import type { DiffToken } from "@/lib/dictation";

const STYLE: Record<DiffToken["status"], string> = {
  ok: "bg-emerald-50 text-emerald-700 border-emerald-200",
  wrong: "bg-rose-50 text-rose-700 border-rose-200",
  missing: "bg-amber-50 text-amber-800 border-amber-300 border-dashed",
  extra: "bg-slate-100 text-slate-500 border-slate-200",
};

/** نمایش کلمه‌به‌کلمهٔ مقایسهٔ پاسخ کاربر با جملهٔ اصلی. */
export function DiffTokens({ tokens }: { tokens: DiffToken[] }) {
  return (
    <div className="flex flex-wrap gap-1.5 justify-center" dir="ltr">
      {tokens.map((t, i) => (
        <span
          key={i}
          className={`inline-flex flex-col items-center rounded-xl border px-2.5 py-1 font-en text-sm font-black leading-tight ${STYLE[t.status]}`}
        >
          <span className={t.status === "extra" ? "line-through" : ""}>{t.text}</span>
          {t.status === "wrong" && t.typed && (
            <span className="text-[10px] font-black opacity-80" dir="ltr">✗ {t.typed}</span>
          )}
        </span>
      ))}
    </div>
  );
}

export function DiffLegend() {
  return (
    <div className="flex flex-wrap gap-3 justify-center text-[11px] font-bold text-slate-500">
      <span>🟩 درست</span>
      <span>🟥 اشتباه (زیرش: نوشتهٔ تو)</span>
      <span>🟨 جا افتاده</span>
      <span>⬜ اضافه</span>
    </div>
  );
}
