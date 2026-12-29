"use client";
import { useState } from "react";
import Link from "next/link";
import { KIDS_COLORS, KIDS_SHAPES, KIDS_NUMBERS, KIDS_FAMILY } from "@/lib/kids";
import { faNum } from "@/lib/fa-num";
import { PrintButton } from "@/components/print-button";

type Topic = "colors" | "shapes" | "numbers" | "family";

const TOPICS: { id: Topic; label: string; emoji: string }[] = [
  { id: "colors", label: "رنگ‌ها", emoji: "🎨" },
  { id: "shapes", label: "شکل‌ها", emoji: "🔷" },
  { id: "numbers", label: "اعداد", emoji: "🔢" },
  { id: "family", label: "خانواده", emoji: "👨‍👩‍👧‍👦" },
];

export default function KidsWorksheetsPage() {
  const [topic, setTopic] = useState<Topic>("colors");

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="no-print">
        <h1 className="text-3xl font-black text-center">🖨️ کاربرگ کودکان (چاپی)</h1>
        <p className="text-center text-slate-500 text-sm mt-1 leading-6">
          کاربرگ‌های چاپی برای رنگ‌ها، شکل‌ها، اعداد و خانواده — قابل چاپ و ذخیرهٔ PDF، حتی بدون اینترنت.
        </p>

        <div className="mt-6 bg-white rounded-3xl border shadow p-5 md:p-6">
          <div className="font-black text-sm mb-2">📚 موضوع کاربرگ</div>
          <div className="flex flex-wrap gap-2">
            {TOPICS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTopic(t.id)}
                className={`px-4 py-2 rounded-full border-2 font-black text-sm transition ${topic === t.id ? "bg-indigo-600 text-white border-indigo-600" : "bg-white border-slate-200"}`}
              >
                {t.emoji} {t.label}
              </button>
            ))}
          </div>
          <div className="mt-5">
            <PrintButton label="🖨️ چاپ / ذخیره PDF" />
          </div>
          <p className="text-[11px] text-slate-400 mt-2 leading-5">
            نوک: در پنجرهٔ چاپ، کاغذ A4 و گزینهٔ «Save as PDF» را انتخاب کن تا فایل ذخیره شود.
          </p>
        </div>
      </div>

      <div className="ws-page mt-6">
        <div className="ws-head">
          <div>
            <div className="ws-title">📝 کاربرگ کودکان</div>
            <div className="ws-sub">
              {TOPICS.find((t) => t.id === topic)?.emoji} {TOPICS.find((t) => t.id === topic)?.label}
            </div>
          </div>
          <div className="ws-meta">
            نام: .....................
            <br />
            تاریخ: .....................
          </div>
        </div>

        {topic === "colors" && <ColorsSheet />}
        {topic === "shapes" && <ShapesSheet />}
        {topic === "numbers" && <NumbersSheet />}
        {topic === "family" && <FamilySheet />}
      </div>

      <div className="no-print mt-6 flex gap-2 justify-center flex-wrap text-sm font-black">
        <Link href="/kids" className="px-5 py-2.5 rounded-2xl bg-white border">👶 پایهٔ کودکان</Link>
        <Link href="/worksheets" className="px-5 py-2.5 rounded-2xl bg-white border">🖨️ کاربرگ واژه‌ها</Link>
      </div>
    </div>
  );
}

function ColorsSheet() {
  const colors = KIDS_COLORS.slice(0, 8);
  return (
    <>
      <section className="ws-sheet">
        <h2>🎨 رنگ‌ها را بخوان و رنگ کن</h2>
        <p className="ws-note">هر دایره را با رنگ نوشته‌شده رنگ کن. سپس نام انگلیسی را روی خط بنویس.</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-2">
          {colors.map((c) => (
            <div key={c.en} className="text-center">
              <div
                className="mx-auto w-16 h-16 rounded-full border-2 border-slate-300"
                style={{ background: c.hex }}
              />
              <div className="ws-en mt-1">{c.en}</div>
              <div className="text-xs font-black">{c.fa}</div>
              <div className="ws-line mt-1" />
            </div>
          ))}
        </div>
      </section>

      <section className="ws-sheet">
        <h2>✍️ رونویسی نام رنگ‌ها</h2>
        <p className="ws-note">نام انگلیسی را روی خط بنویس.</p>
        {colors.map((c) => (
          <div key={c.en} className="ws-trace-row">
            <div className="ws-word-info">
              <span style={{ display: "inline-block", width: 14, height: 14, borderRadius: 999, background: c.hex, border: "1px solid #94a3b8" }} />
              <span>{c.fa}</span>
            </div>
            <div className="ws-trace-lines">
              <span className="ws-trace">{c.en}</span>
              <span className="ws-trace">{c.en}</span>
              <span className="ws-line" />
            </div>
          </div>
        ))}
      </section>
    </>
  );
}

function ShapesSheet() {
  const shapes = KIDS_SHAPES;
  return (
    <>
      <section className="ws-sheet">
        <h2>🔷 شکل‌ها را بشناس</h2>
        <p className="ws-note">هر شکل را رنگ کن و نام انگلیسی آن را بنویس.</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-2">
          {shapes.map((s) => (
            <div key={s.en} className="text-center">
              <div className="text-5xl">{s.emoji}</div>
              <div className="ws-en mt-1">{s.en}</div>
              <div className="text-xs font-black">{s.fa}</div>
              <div className="ws-line mt-1" />
            </div>
          ))}
        </div>
      </section>

      <section className="ws-sheet">
        <h2>✍️ رونویسی نام شکل‌ها</h2>
        <p className="ws-note">نام انگلیسی را روی خط بنویس.</p>
        {shapes.map((s) => (
          <div key={s.en} className="ws-trace-row">
            <div className="ws-word-info">
              <span>{s.emoji}</span>
              <span>{s.fa}</span>
            </div>
            <div className="ws-trace-lines">
              <span className="ws-trace">{s.en}</span>
              <span className="ws-trace">{s.en}</span>
              <span className="ws-line" />
            </div>
          </div>
        ))}
      </section>
    </>
  );
}

function NumbersSheet() {
  const nums = KIDS_NUMBERS.slice(0, 10);
  return (
    <>
      <section className="ws-sheet">
        <h2>🔢 اعداد را بشمار و بنویس</h2>
        <p className="ws-note">تعداد اشکال را بشمار و عدد را در کادر بنویس.</p>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mt-2">
          {nums.map((n) => (
            <div key={n.n} className="text-center border rounded-2xl p-3">
              <div className="text-2xl tracking-widest">
                {Array.from({ length: n.n }).map((_, i) => (
                  <span key={i}>⭐</span>
                ))}
              </div>
              <div className="ws-line mt-2" />
              <div className="text-xs font-black mt-1">{n.fa}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="ws-sheet">
        <h2>✍️ رونویسی عدد و نام آن</h2>
        <p className="ws-note">عدد و نام انگلیسی را روی خط بنویس.</p>
        {nums.map((n) => (
          <div key={n.n} className="ws-trace-row">
            <div className="ws-word-info">
              <span className="text-xl font-black">{faNum(n.n)}</span>
              <span>{n.fa}</span>
            </div>
            <div className="ws-trace-lines">
              <span className="ws-trace">{n.en}</span>
              <span className="ws-trace">{n.en}</span>
              <span className="ws-line" />
            </div>
          </div>
        ))}
      </section>
    </>
  );
}

function FamilySheet() {
  return (
    <>
      <section className="ws-sheet">
        <h2>👨‍👩‍👧‍👦 اعضای خانواده</h2>
        <p className="ws-note">تصویر هر عضو خانواده را با نام انگلیسی وصل کن.</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-2">
          {KIDS_FAMILY.map((f) => (
            <div key={f.en} className="text-center">
              <div className="text-5xl">{f.emoji}</div>
              <div className="ws-en mt-1">{f.en}</div>
              <div className="text-xs font-black">{f.fa}</div>
              <div className="ws-line mt-1" />
            </div>
          ))}
        </div>
      </section>

      <section className="ws-sheet">
        <h2>✍️ رونویسی نام اعضای خانواده</h2>
        <p className="ws-note">نام انگلیسی را روی خط بنویس.</p>
        {KIDS_FAMILY.map((f) => (
          <div key={f.en} className="ws-trace-row">
            <div className="ws-word-info">
              <span>{f.emoji}</span>
              <span>{f.fa}</span>
            </div>
            <div className="ws-trace-lines">
              <span className="ws-trace">{f.en}</span>
              <span className="ws-trace">{f.en}</span>
              <span className="ws-line" />
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
