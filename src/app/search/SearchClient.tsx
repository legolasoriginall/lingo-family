"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import type { SeedBook } from "@/lib/family-types";
import { STUDY_TIPS } from "@/lib/study-tips";
import { ESSENTIAL_PHRASES } from "@/lib/essential-phrases";
import { IDIOMS } from "@/lib/idioms";
import { searchPackWords } from "@/lib/word-packs";
import { searchSituations } from "@/lib/situations";
import { CORE_WORDS } from "@/lib/core-words";
import { READING_PASSAGES } from "@/lib/reading-passages";
import { LINKING_WORDS } from "@/lib/linking-words";
import { COLLOCATIONS } from "@/lib/collocations";
import { PREPOSITIONS } from "@/lib/prepositions";
import { PHRASAL_VERBS } from "@/lib/phrasal-verbs";
import { MINIMAL_PAIRS } from "@/lib/minimal-pairs";
import { SMALL_TALK } from "@/lib/small-talk";
import { FUNCTIONS } from "@/lib/functions";
import { STRESS_RULES } from "@/lib/stress-rules";
import { METHODS } from "@/lib/methods";
import { COURSE_STEPS } from "@/lib/course";
import { KIDS_ALPHABET, KIDS_NUMBERS, KIDS_ORDINALS, KIDS_COLORS, KIDS_DAYS, KIDS_MONTHS, KIDS_SHAPES, KIDS_FAMILY, KIDS_PHRASES } from "@/lib/kids";
import { SpeakButtons } from "@/components/speak";
const SUGGESTIONS = ["apple", "خانواده", "گذشته", "سفر", "رنگ", "غذا", "مدرسه", "باران"];

const QUICK: [string, string, string][] = [
  ["/core-words", "💎", "واژه‌های طلایی"],
  ["/reading", "📖", "متن خواندنی"],
  ["/situations", "🗣️", "موقعیت‌ها"],
  ["/linking-words", "🔗", "کلمات ربط"],
  ["/collocations", "🧱", "هم‌نشینی"],
  ["/idioms", "🧩", "اصطلاح‌ها"],
  ["/grammar", "🧠", "گرامر"],
  ["/tutor", "🦉", "معلم هوشمند"],
  ["/coloring", "🎨", "رنگ‌آمیزی"],
  ["/video-lessons", "🎬", "ویدیوی آموزشی"],
];

export default function SearchClient({ books }: { books: SeedBook[] }) {
  const [q, setQ] = useState("");
  const res = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (needle.length < 2) return { words: [], units: [], grams: [], tips: [], phrases: [], idioms: [], packs: [], situations: [], core: [], reading: [], linking: [], collocations: [], prepositions: [], phrasals: [], minPairs: [], smallTalk: [], functions: [], stress: [], methods: [], course: [], kids: [] };
    const words: { en: string; fa: string; emoji: string; book: string; unit: string; level: number; pos: number }[] = [];
    const units: { titleFa: string; titleEn: string; book: string; slug: string; level: number; pos: number }[] = [];
    const grams: { gFa: string; gEn: string; unitFa: string; book: string; level: number; pos: number }[] = [];
    books.forEach((b) => b.units.forEach((u) => {
      if (u.titleFa.includes(q.trim()) || u.titleEn.toLowerCase().includes(needle) || u.themeFa.includes(q.trim()))
        units.push({ titleFa: u.titleFa, titleEn: u.titleEn, book: b.titleFa, slug: b.slug, level: b.level, pos: u.position });
      if (u.gFa.includes(q.trim()) || u.gEn.toLowerCase().includes(needle))
        grams.push({ gFa: u.gFa, gEn: u.gEn, unitFa: u.titleFa, book: b.titleFa, level: b.level, pos: u.position });
      u.vocab.forEach((v) => {
        if (v.en.toLowerCase().includes(needle) || v.fa.includes(q.trim()))
          words.push({ en: v.en, fa: v.fa, emoji: v.emoji, book: b.titleFa, unit: u.titleFa, level: b.level, pos: u.position });
      });
    }));
    return { words: words.slice(0, 24), units: units.slice(0, 8), grams: grams.slice(0, 8),
      tips: STUDY_TIPS.filter((t) => t.t.includes(q.trim()) || t.d.includes(q.trim())).slice(0, 9),
      phrases: ESSENTIAL_PHRASES.filter((p) => p.en.toLowerCase().includes(needle) || p.fa.includes(q.trim())).slice(0, 9),
      idioms: IDIOMS.filter((x) => x.en.toLowerCase().includes(needle) || x.fa.includes(q.trim()) || x.literal.includes(q.trim())).slice(0, 9),
      packs: searchPackWords(q.trim()).slice(0, 9),
      situations: searchSituations(q.trim()).slice(0, 6),
      core: CORE_WORDS.filter((w) => w.en.toLowerCase().includes(needle) || w.fa.includes(q.trim())).slice(0, 12),
      reading: READING_PASSAGES.filter((p) => p.title.toLowerCase().includes(needle) || p.titleFa.includes(q.trim()) || p.topic.includes(q.trim()) || p.text.toLowerCase().includes(needle)).slice(0, 8),
      linking: LINKING_WORDS.filter((l) => l.word.toLowerCase().includes(needle) || l.fa.includes(q.trim())).slice(0, 8),
      collocations: COLLOCATIONS.filter((c) => c.en.toLowerCase().includes(needle) || c.fa.includes(q.trim())).slice(0, 8),
      prepositions: PREPOSITIONS.filter((p) => p.head.toLowerCase().includes(needle) || p.fa.includes(q.trim())).slice(0, 8),
      phrasals: PHRASAL_VERBS.filter((p) => p.en.toLowerCase().includes(needle) || p.fa.includes(q.trim())).slice(0, 8),
      minPairs: MINIMAL_PAIRS.filter((m) => m.a.toLowerCase().includes(needle) || m.b.toLowerCase().includes(needle)).slice(0, 6),
      smallTalk: SMALL_TALK.filter((s) => s.qEn.toLowerCase().includes(needle) || s.aEn.toLowerCase().includes(needle) || s.qFa.includes(q.trim()) || s.aFa.includes(q.trim())).slice(0, 8),
      functions: FUNCTIONS.filter((f) => f.fa.includes(q.trim()) || f.formal.toLowerCase().includes(needle) || f.neutral.toLowerCase().includes(needle) || f.casual.toLowerCase().includes(needle)).slice(0, 8),
      stress: STRESS_RULES.filter((r) => r.title.toLowerCase().includes(needle) || r.ruleFa.includes(q.trim()) || r.examples.some((e) => e.en.toLowerCase().includes(needle))).slice(0, 6),
      methods: METHODS.filter((m) => m.title.toLowerCase().includes(needle) || m.fa.includes(q.trim()) || m.why.includes(q.trim()) || m.steps.some((st) => st.includes(q.trim()))).slice(0, 6),
      course: COURSE_STEPS.filter((c) => c.title.toLowerCase().includes(needle) || c.fa.includes(q.trim()) || c.goal.includes(q.trim())).slice(0, 6),
      kids: [
        ...KIDS_ALPHABET.filter((k) => k.letter.toLowerCase().includes(needle) || k.word.toLowerCase().includes(needle) || k.fa.includes(q.trim())).map((k) => ({ en: `${k.letter} — ${k.word}`, fa: k.fa, kind: "الفبا", emoji: k.emoji })),
        ...KIDS_NUMBERS.filter((k) => k.en.toLowerCase().includes(needle) || k.fa.includes(q.trim())).map((k) => ({ en: k.en, fa: k.fa, kind: "عدد", emoji: "🔢" })),
        ...KIDS_ORDINALS.filter((k) => k.en.toLowerCase().includes(needle) || k.fa.includes(q.trim())).map((k) => ({ en: k.en, fa: k.fa, kind: "ترتیبی", emoji: "🏅" })),
        ...KIDS_COLORS.filter((k) => k.en.toLowerCase().includes(needle) || k.fa.includes(q.trim())).map((k) => ({ en: k.en, fa: k.fa, kind: "رنگ", emoji: "🎨" })),
        ...KIDS_DAYS.filter((k) => k.en.toLowerCase().includes(needle) || k.fa.includes(q.trim())).map((k) => ({ en: k.en, fa: k.fa, kind: "روز", emoji: "📅" })),
        ...KIDS_MONTHS.filter((k) => k.en.toLowerCase().includes(needle) || k.fa.includes(q.trim())).map((k) => ({ en: k.en, fa: k.fa, kind: "ماه", emoji: "📆" })),
        ...KIDS_SHAPES.filter((k) => k.en.toLowerCase().includes(needle) || k.fa.includes(q.trim())).map((k) => ({ en: k.en, fa: k.fa, kind: "شکل", emoji: k.emoji })),
        ...KIDS_FAMILY.filter((k) => k.en.toLowerCase().includes(needle) || k.fa.includes(q.trim())).map((k) => ({ en: k.en, fa: k.fa, kind: "خانواده", emoji: k.emoji })),
        ...KIDS_PHRASES.filter((k) => k.en.toLowerCase().includes(needle) || k.fa.includes(q.trim())).map((k) => ({ en: k.en, fa: k.fa, kind: "جمله", emoji: "🗣️" })),
      ].slice(0, 12),
    };
  }, [q, books]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-center">🔍 جست‌وجوی سراسری</h1>
      <p className="text-center text-slate-500 text-sm mt-1">واژه، درس، گرامر، اصطلاح، موقعیت و واژه‌نامه — با کلید <kbd className="bg-slate-100 border rounded px-1.5 font-en">/</kbd> سریع باز کن</p>
      <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="...مثل apple، سیب، گذشته، سفر"
        className="mt-5 w-full px-5 py-4 rounded-2xl border-2 border-indigo-100 focus:border-indigo-400 outline-none font-bold shadow text-lg" />
      {q.trim().length < 2 && (
        <div className="mt-5">
          <div className="text-xs font-black text-slate-500">پیشنهادهای پرجستجو</div>
          <div className="mt-2 flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button key={s} onClick={() => setQ(s)} className="px-3 py-1.5 rounded-full bg-white border text-xs font-black">{s}</button>
            ))}
          </div>
          <div className="mt-5 text-xs font-black text-slate-500">یا مستقیم برو سراغ بخش‌ها</div>
          <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2">
            {QUICK.map(([href, e, t]) => (
              <Link key={href} href={href} className="bg-white rounded-2xl border p-3 text-center card-hover">
                <div className="text-2xl">{e}</div><div className="text-[11px] font-black mt-1">{t}</div>
              </Link>
            ))}
          </div>
        </div>
      )}
      {q.trim().length >= 2 && (
        <div className="mt-6 space-y-6">
          {res.units.length > 0 && (
            <div><div className="font-black mb-2">📖 درس‌ها ({res.units.length})</div>
              <div className="grid sm:grid-cols-2 gap-2">{res.units.map((u, i) => (
                <Link key={i} href={`/learn/${u.level * 100 + u.pos}`} className="bg-white rounded-2xl p-3 border shadow text-sm font-bold">📖 {u.titleFa} <span className="font-en text-xs text-slate-400">{u.titleEn}</span><div className="text-[11px] text-slate-400">{u.book}</div></Link>
              ))}</div></div>
          )}
          {res.grams.length > 0 && (
            <div><div className="font-black mb-2">🧠 گرامرها ({res.grams.length})</div>
              <div className="grid sm:grid-cols-2 gap-2">{res.grams.map((g, i) => (
                <Link key={i} href={`/learn/${g.level * 100 + g.pos}`} className="bg-violet-50 border border-violet-200 rounded-2xl p-3 text-sm font-bold">✏️ {g.gFa}<div className="font-en text-xs text-slate-500">{g.gEn}</div><div className="text-[11px] text-slate-400">{g.unitFa} • {g.book}</div></Link>
              ))}</div></div>
          )}
                      {res.idioms.length > 0 && (
              <div><div className="font-black mb-2">🧩 اصطلاح‌ها ({res.idioms.length})</div>
                <div className="grid sm:grid-cols-2 gap-2">{res.idioms.map((x, i) => (
                  <Link key={i} href="/idioms" className="bg-fuchsia-50 border border-fuchsia-200 rounded-2xl p-3 text-sm font-bold"><span className="font-en" dir="ltr">{x.en}</span> — {x.fa}<div className="text-[11px] text-slate-400">{x.kind} • {x.level}</div></Link>
                ))}</div></div>
            )}
            {res.packs.length > 0 && (
              <div><div className="font-black mb-2">🗂️ واژه‌نامهٔ موضوعی ({res.packs.length})</div>
                <div className="grid sm:grid-cols-3 gap-2">{res.packs.map((w, i) => (
                  <Link key={i} href="/vocabulary" className="bg-lime-50 border border-lime-200 rounded-2xl p-3 text-sm font-bold"><span className="font-en" dir="ltr">{w.en}</span> — {w.fa}<div className="text-[11px] text-slate-400">{w.packEmoji} {w.packFa}</div></Link>
                ))}</div></div>
            )}
            {res.situations.length > 0 && (
              <div><div className="font-black mb-2">🗣️ موقعیت‌ها ({res.situations.length})</div>
                <div className="grid sm:grid-cols-2 gap-2">{res.situations.map((x) => (
                  <Link key={x.id} href={`/situations#${x.id}`} className="bg-teal-50 border border-teal-200 rounded-2xl p-3 text-sm font-bold">{x.emoji} {x.titleFa}<div className="text-[11px] text-slate-500">{x.lines.length} جمله • {x.level}</div></Link>
                ))}</div></div>
            )}
            {res.phrases.length > 0 && (
              <div><div className="font-black mb-2">🗣️ جمله‌ها ({res.phrases.length})</div>
                <div className="grid sm:grid-cols-2 gap-2">{res.phrases.map((p, i) => (
                  <Link key={i} href="/phrases" className="bg-sky-50 border border-sky-200 rounded-2xl p-3 text-sm font-bold"><span className="font-en" dir="ltr">{p.en}</span><div className="text-[11px] text-slate-500">{p.fa}</div></Link>
                ))}</div></div>
            )}
            {res.tips.length > 0 && (
              <div><div className="font-black mb-2">💡 نکته‌ها ({res.tips.length})</div>
                <div className="grid sm:grid-cols-2 gap-2">{res.tips.map((t, i) => (
                  <Link key={i} href="/tips" className="bg-amber-50 border border-amber-200 rounded-2xl p-3 text-sm font-bold">{t.e} {t.t}<div className="text-[11px] text-slate-500 font-normal mt-1">{t.d}</div></Link>
                ))}</div></div>
            )}
            {res.smallTalk.length > 0 && (
              <div><div className="font-black mb-2">💬 گفت‌وگوی روزمره ({res.smallTalk.length})</div>
                <div className="grid sm:grid-cols-2 gap-2">{res.smallTalk.map((s) => (
                  <Link key={s.id} href="/small-talk" className="bg-teal-50 border border-teal-200 rounded-2xl p-3 text-sm font-bold">
                    <span className="font-en" dir="ltr">{s.qEn}</span>
                    <div className="text-[11px] text-slate-500 font-normal mt-1">{s.qFa}</div>
                  </Link>
                ))}</div></div>
            )}
            {res.functions.length > 0 && (
              <div><div className="font-black mb-2">🎭 کارکرد زبان ({res.functions.length})</div>
                <div className="grid sm:grid-cols-2 gap-2">{res.functions.map((f) => (
                  <Link key={f.id} href="/functions" className="bg-violet-50 border border-violet-200 rounded-2xl p-3 text-sm font-bold">
                    {f.fa}
                    <div className="text-[11px] text-slate-500 font-normal mt-1 font-en" dir="ltr">{f.neutral}</div>
                  </Link>
                ))}</div></div>
            )}
            {res.stress.length > 0 && (
              <div><div className="font-black mb-2">🎵 تکیه و آهنگ ({res.stress.length})</div>
                <div className="grid sm:grid-cols-2 gap-2">{res.stress.map((r) => (
                  <Link key={r.id} href="/stress" className="bg-rose-50 border border-rose-200 rounded-2xl p-3 text-sm font-bold">
                    <span className="font-en" dir="ltr">{r.title}</span>
                    <div className="text-[11px] text-slate-500 font-normal mt-1">{r.ruleFa}</div>
                  </Link>
                ))}</div></div>
            )}
            {res.course.length > 0 && (
              <div><div className="font-black mb-2">🗺️ دورهٔ ۱۲۰ گامی ({res.course.length})</div>
                <div className="grid sm:grid-cols-2 gap-2">{res.course.map((c) => (
                  <Link key={c.id} href="/course" className="bg-teal-50 border border-teal-200 rounded-2xl p-3 text-sm font-bold">
                    مرحلهٔ {c.stage} · {c.fa}
                    <div className="text-[11px] text-slate-500 font-normal mt-1">{c.goal}</div>
                  </Link>
                ))}</div></div>
            )}
            {res.kids.length > 0 && (
              <div><div className="font-black mb-2">👶 پایهٔ کودکان ({res.kids.length})</div>
                <div className="grid sm:grid-cols-2 gap-2">{res.kids.map((k, i) => (
                  <Link key={i} href="/kids" className="bg-pink-50 border border-pink-200 rounded-2xl p-3 text-sm font-bold">
                    {k.emoji} <span className="font-en" dir="ltr">{k.en}</span> — {k.fa}
                    <div className="text-[11px] text-slate-500 font-normal mt-1">{k.kind}</div>
                  </Link>
                ))}</div></div>
            )}
            {res.methods.length > 0 && (
              <div><div className="font-black mb-2">🧠 روش‌های یادگیری ({res.methods.length})</div>
                <div className="grid sm:grid-cols-2 gap-2">{res.methods.map((m) => (
                  <Link key={m.id} href="/methods" className="bg-amber-50 border border-amber-200 rounded-2xl p-3 text-sm font-bold">
                    {m.emoji} {m.fa}
                    <div className="text-[11px] text-slate-500 font-normal mt-1">{m.time}</div>
                  </Link>
                ))}</div></div>
            )}
            {res.core.length > 0 && (
              <div><div className="font-black mb-2">💎 واژه‌های طلایی ({res.core.length})</div>
                <div className="grid sm:grid-cols-3 gap-2">{res.core.map((w) => (
                  <Link key={w.en} href="/core-words" className="bg-violet-50 border border-violet-200 rounded-2xl p-3 text-sm font-bold flex items-center gap-2">
                    <span className="flex-1"><span className="font-en" dir="ltr">{w.en}</span> — {w.fa}<div className="text-[11px] text-slate-400 font-normal">باند {w.band} • {w.ph}</div></span>
                    <SpeakButtons text={w.en} variant="icon" />
                  </Link>
                ))}</div></div>
            )}
            {res.reading.length > 0 && (
              <div><div className="font-black mb-2">📖 متن‌های خواندنی ({res.reading.length})</div>
                <div className="grid sm:grid-cols-2 gap-2">{res.reading.map((p) => (
                  <Link key={p.id} href="/reading" className="bg-white rounded-2xl p-3 border shadow text-sm font-bold">📖 {p.titleFa}<div className="text-[11px] text-slate-400">{p.level} • {p.topic} • {p.questions.length} سوال</div></Link>
                ))}</div></div>
            )}
            {res.linking.length > 0 && (
              <div><div className="font-black mb-2">🔗 کلمات ربط ({res.linking.length})</div>
                <div className="grid sm:grid-cols-2 gap-2">{res.linking.map((l) => (
                  <Link key={l.id} href="/linking-words" className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 text-sm font-bold"><span className="font-en" dir="ltr">{l.word}</span> — {l.fa}<div className="text-[11px] text-slate-500 font-normal mt-1">{l.exEn}</div></Link>
                ))}</div></div>
            )}
            {res.collocations.length > 0 && (
              <div><div className="font-black mb-2">🧱 هم‌نشینی‌ها ({res.collocations.length})</div>
                <div className="grid sm:grid-cols-2 gap-2">{res.collocations.map((c) => (
                  <Link key={c.id} href="/collocations" className="bg-rose-50 border border-rose-200 rounded-2xl p-3 text-sm font-bold"><span className="font-en" dir="ltr">{c.en}</span> — {c.fa}</Link>
                ))}</div></div>
            )}
            {res.prepositions.length > 0 && (
              <div><div className="font-black mb-2">📍 حروف اضافه ({res.prepositions.length})</div>
                <div className="grid sm:grid-cols-2 gap-2">{res.prepositions.map((p) => (
                  <Link key={p.id} href="/prepositions" className="bg-sky-50 border border-sky-200 rounded-2xl p-3 text-sm font-bold"><span className="font-en" dir="ltr">{p.head}</span> — {p.fa}<div className="text-[11px] text-slate-500 font-normal mt-1">{p.exEn}</div></Link>
                ))}</div></div>
            )}
            {res.phrasals.length > 0 && (
              <div><div className="font-black mb-2">🧩 فعل‌های عبارتی ({res.phrasals.length})</div>
                <div className="grid sm:grid-cols-2 gap-2">{res.phrasals.map((p) => (
                  <Link key={p.en} href="/phrasal-verbs" className="bg-indigo-50 border border-indigo-200 rounded-2xl p-3 text-sm font-bold"><span className="font-en" dir="ltr">{p.en}</span> — {p.fa}</Link>
                ))}</div></div>
            )}
            {res.minPairs.length > 0 && (
              <div><div className="font-black mb-2">🎧 جفت‌های تلفظی ({res.minPairs.length})</div>
                <div className="grid sm:grid-cols-2 gap-2">{res.minPairs.map((m) => (
                  <Link key={m.id} href="/minimal-pairs" className="bg-amber-50 border border-amber-200 rounded-2xl p-3 text-sm font-bold font-en" dir="ltr">{m.a} / {m.b}</Link>
                ))}</div></div>
            )}
            {res.words.length > 0 && (
            <div><div className="font-black mb-2">🔤 واژه‌ها ({res.words.length})</div>
              <div className="grid sm:grid-cols-3 gap-2">{res.words.map((w, i) => (
                <div key={i} className="bg-white rounded-2xl p-3 border shadow flex items-center gap-2">
                  <span className="text-3xl">{w.emoji}</span>
                  <div className="flex-1"><div className="font-en font-black text-indigo-700" dir="ltr" style={{ textAlign: "left" }}>{w.en}</div><div className="text-sm font-black">{w.fa}</div><div className="text-[10px] text-slate-400">{w.book} • {w.unit}</div></div>
                  <SpeakButtons text={w.en} variant="icon" />
                </div>
              ))}</div></div>
          )}
                      {res.words.length === 0 && res.units.length === 0 && res.grams.length === 0 && res.tips.length === 0 && res.phrases.length === 0 && res.idioms.length === 0 && res.packs.length === 0 && res.situations.length === 0 && res.core.length === 0 && res.reading.length === 0 && res.linking.length === 0 && res.collocations.length === 0 && res.prepositions.length === 0 && res.phrasals.length === 0 && res.minPairs.length === 0 && res.smallTalk.length === 0 && res.functions.length === 0 && res.stress.length === 0 && res.methods.length === 0 && res.course.length === 0 && (
            <div className="text-center text-slate-400 font-bold py-10">چیزی پیدا نشد 😢 — املای دیگری را امتحان کن</div>
          )}
        </div>
      )}
    </div>
  );
}
