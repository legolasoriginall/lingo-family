import { seededPick } from "./advanced";
import type { WorksheetWord } from "./practice-data";

/** کاربرگ‌های چاپی: رونویسی، وصل‌کردن، جای خالی و دیکته — همه از واژه‌های یک درس/بسته. */

export type SheetKind = "trace" | "match" | "fill" | "dictation";

export const SHEET_KINDS: { id: SheetKind; label: string; emoji: string; hint: string }[] = [
  { id: "trace", label: "رونویسی و تمرین نوشتن", emoji: "✍️", hint: "کلمهٔ خاکستری را روی خط بنویس." },
  { id: "match", label: "وصل‌کردن انگلیسی به فارسی", emoji: "🔗", hint: "حرف هر معنی را کنار کلمهٔ انگلیسی بنویس." },
  { id: "fill", label: "جای خالی در جمله", emoji: "🧩", hint: "از واژه‌های داخل کادر استفاده کن." },
  { id: "dictation", label: "دیکتهٔ شنیداری", emoji: "🎧", hint: "والدین/معلم جمله را می‌خواند، کودک می‌نویسد." },
];

export type TraceSheet = { kind: "trace"; items: WorksheetWord[] };
export type MatchSheet = {
  kind: "match";
  /** ستون انگلیسی (شماره‌دار) */
  en: WorksheetWord[];
  /** ستون فارسی (حرف‌دار) — ترتیب متفاوت تا وصل‌کردن معنا داشته باشد */
  fa: WorksheetWord[];
};
export type FillSheet = {
  kind: "fill";
  bank: string[];
  items: { sentence: string; answer: string; fa: string }[];
};
export type DictationSheet = {
  kind: "dictation";
  items: { sentence: string; fa: string }[];
};
export type Sheet = TraceSheet | MatchSheet | FillSheet | DictationSheet;

const FA_LETTERS = ["آ", "ب", "پ", "ت", "ث", "ج", "چ", "ح", "خ", "د", "ذ", "ر", "ز", "ژ", "س", "ش"];

export function faLetter(index: number): string {
  return FA_LETTERS[index] ?? String(index + 1);
}

export function buildTraceSheet(words: WorksheetWord[]): TraceSheet {
  return { kind: "trace", items: words };
}

export function buildMatchSheet(words: WorksheetWord[], seed: string): MatchSheet {
  const en = seededPick(words, words.length, `${seed}-en`);
  let fa = seededPick(words, words.length, `${seed}-fa`);
  // اگر تصادفاً ترتیب هر دو یکی شد، یکی را جابه‌جا کن تا وصل‌کردن بی‌معنا نشود.
  if (fa.every((w, i) => w.en === en[i].en)) {
    fa = [...fa.slice(1), fa[0]];
  }
  return { kind: "match", en, fa };
}

/** جای کلمه را در جمله خالی می‌کند؛ اگر کلمه در جمله نبود (صرف‌شده بود) با پسوندهای رایج تلاش می‌کند. */
export function blankOut(sentence: string, word: string): string | null {
  const w = word.trim();
  if (!w) return null;
  const esc = w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const tries = [
    new RegExp(`\\b${esc}\\b`, "i"),
    new RegExp(`\\b${esc}s\\b`, "i"),
    new RegExp(`\\b${esc}es\\b`, "i"),
    new RegExp(`\\b${esc}ed\\b`, "i"),
    new RegExp(`\\b${esc}d\\b`, "i"),
    new RegExp(`\\b${esc.replace(/y$/i, "")}ies\\b`, "i"),
    new RegExp(`\\b${esc.replace(/e$/i, "")}ing\\b`, "i"),
    new RegExp(`\\b${esc}ing\\b`, "i"),
  ];
  for (const re of tries) {
    if (re.test(sentence)) return sentence.replace(re, "________");
  }
  return null;
}

export function buildFillSheet(words: WorksheetWord[], seed: string, count = 6): FillSheet {
  const items: { sentence: string; answer: string; fa: string }[] = [];
  for (const w of seededPick(words, words.length, `${seed}-fill`)) {
    if (items.length >= count) break;
    const blanked = blankOut(w.exEn, w.en);
    if (!blanked) continue;
    items.push({ sentence: blanked, answer: w.en, fa: w.fa });
  }
  const bank = seededPick(items.map((it) => it.answer), items.length, `${seed}-bank`);
  return { kind: "fill", bank, items };
}

export function buildDictationSheet(words: WorksheetWord[], seed: string, count = 6): DictationSheet {
  const chosen = seededPick(words, words.length, `${seed}-dict`).slice(0, count);
  return { kind: "dictation", items: chosen.map((w) => ({ sentence: w.exEn, fa: w.fa })) };
}

export function buildSheet(kind: SheetKind, words: WorksheetWord[], seed: string, count = 6): Sheet {
  switch (kind) {
    case "trace": return buildTraceSheet(words.slice(0, Math.min(words.length, Math.max(count, 6))));
    case "match": return buildMatchSheet(words, seed);
    case "fill": return buildFillSheet(words, seed, count);
    case "dictation": return buildDictationSheet(words, seed, count);
  }
}
