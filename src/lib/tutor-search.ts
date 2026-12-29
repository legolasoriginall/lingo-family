import type { TutorReply } from "./tutor";
import { IDIOMS } from "./idioms";
import { PHRASAL_VERBS } from "./phrasal-verbs";
import { COLLOCATIONS } from "./collocations";
import { LINKING_WORDS } from "./linking-words";
import { MISTAKES } from "./mistakes";
import { METHODS } from "./methods";
import { SMALL_TALK } from "./small-talk";
import { FUNCTIONS } from "./functions";
import { CONFUSING_PAIRS } from "./confusing-words";
import { SEED_BOOKS } from "./family-data";
import { ESSENTIAL_PHRASES } from "./essential-phrases";
import { MORE_PHRASES } from "./essential-phrases-more";
import { MORE2_PHRASES } from "./essential-phrases-more2";
import { SITUATIONS } from "./situations";
import { ALL_TIPS } from "./study-tips-all";
import { TENSES12 } from "./tenses12";
import { IRREGULAR_VERBS } from "./irregular-verbs";
import { GRAMMAR_CARDS } from "./grammar-plus";
import { ALL_PACK_WORDS } from "./word-packs";
import { levenshtein } from "./advanced";
import { lessonId } from "./lesson";

/** واژه‌های انگلیسیِ پرسش (۳ حرف یا بیشتر) برای جست‌وجوی سراسری. */
function tokens(raw: string): string[] {
  return (raw.toLowerCase().match(/[a-z][a-z'-]{2,}/g) ?? []).slice(0, 4);
}

/** واژه‌های فارسیِ پرسش (۲ حرف یا بیشتر) — برای پرسش‌های کاملاً فارسی. */
function faTokens(raw: string): string[] {
  return (raw.match(/[\u0600-\u06FF]{2,}/g) ?? [])
    .filter((w) => !["چیست", "یعنی", "معنی", "چطور", "بگو", "لطفا", "می", "شود", "کن", "چه", "چیه", "را", "به", "از", "که", "با", "برای", "یک", "من", "تو", "او", "ما", "شما", "این", "آن", "ها", "های", "است", "نیست", "دارم", "داری", "دارد", "می‌خواهم", "میخواهم"].includes(w))
    .slice(0, 3);
}

type BookWord = { en: string; fa: string; ph: string; exEn: string; exFa: string; emoji: string; bookFa: string; slug: string; level: number; pos: number };
let BOOK_WORDS: BookWord[] | null = null;
function bookWords(): BookWord[] {
  if (!BOOK_WORDS) {
    BOOK_WORDS = [];
    SEED_BOOKS.forEach((b) => b.units.forEach((u) => u.vocab.forEach((v) => {
      BOOK_WORDS!.push({ ...v, bookFa: b.titleFa, slug: b.slug, level: b.level, pos: u.position });
    })));
  }
  return BOOK_WORDS;
}

/**
 * جست‌وجوی سراسری معلم (نسخهٔ کامل دور ۱۴): وقتی هیچ intentی جواب نمی‌دهد،
 * از همهٔ مجموعه‌های محتوا — کتاب‌ها، بسته‌ها، اصطلاح، فعل عبارتی، هم‌نشینی،
 * اشتباه، روش، گفت‌وگو، جمله‌ها، موقعیت‌ها، نکته‌ها، زمان‌ها، افعال بی‌قاعده و
 * برگه‌های گرامر — نتیجه می‌دهد؛ هم با واژهٔ انگلیسی و هم فارسی، و در نهایت
 * با تطبیق فازی («منظورت … بود؟») تا هیچ پرسشی بی‌پاسخ نماند.
 */
export function universalSearch(q: string): TutorReply | null {
  const raw = q.trim();
  if (!raw) return null;
  const ts = tokens(raw);
  const fs = faTokens(raw);
  if (!ts.length && !fs.length) return null;
  const has = (text: string) => ts.some((t) => text.toLowerCase().includes(t));
  const hasFa = (text: string) => fs.some((t) => text.includes(t));
  const match = (en: string, fa: string) => has(en) || hasFa(fa);

  // ── واژهٔ کتاب/بسته (مفیدترین نتیجه) ──
  const words = bookWords().filter((w) => match(w.en, w.fa)).slice(0, 2);
  const packs = words.length ? [] : ALL_PACK_WORDS.filter((w) => match(w.en, w.fa)).slice(0, 2);

  const idioms = IDIOMS.filter((i) => match(i.en, i.fa)).slice(0, 3);
  const phrasals = PHRASAL_VERBS.filter((p) => match(p.en, p.fa)).slice(0, 3);
  const collocations = COLLOCATIONS.filter((c) => match(c.en, c.fa)).slice(0, 3);
  const linking = LINKING_WORDS.filter((l) => match(l.word, l.fa)).slice(0, 3);
  const mistakes = MISTAKES.filter((m) => has(m.wrong) || has(m.right)).slice(0, 2);
  const methods = METHODS.filter((m) => match(m.title, m.fa) || hasFa(m.why)).slice(0, 2);
  const talk = SMALL_TALK.filter((s) => has(s.qEn) || has(s.aEn) || hasFa(s.qFa)).slice(0, 2);
  const funcs = FUNCTIONS.filter((f) => has(f.neutral) || hasFa(f.fa) || has(f.formal)).slice(0, 2);
  const pairs = CONFUSING_PAIRS.filter((p) => has(p.a.w) || has(p.b.w)).slice(0, 2);
  const phrases = [...ESSENTIAL_PHRASES, ...MORE_PHRASES, ...MORE2_PHRASES].filter((p) => match(p.en, p.fa)).slice(0, 3);
  const sitLines = SITUATIONS.flatMap((s) => s.lines.filter((l) => match(l.en, l.fa)).map((l) => ({ ...l, titleFa: s.titleFa, id: s.id }))).slice(0, 3);
  const tips = ALL_TIPS.filter((t) => hasFa(t.t) || hasFa(t.d)).slice(0, 2);
  const tenses = TENSES12.filter((t) => has(t.en) || hasFa(t.fa)).slice(0, 1);
  const irregulars = IRREGULAR_VERBS.filter((v) => ts.some((t) => [v.b, v.p, v.pp].includes(t))).slice(0, 2);
  const cards = GRAMMAR_CARDS.filter((g) => has(g.titleEn) || hasFa(g.titleFa)).slice(0, 1);

  const total = words.length + packs.length + idioms.length + phrasals.length + collocations.length + linking.length +
    mistakes.length + methods.length + talk.length + funcs.length + pairs.length + phrases.length +
    sitLines.length + tips.length + tenses.length + irregulars.length + cards.length;

  if (total === 0) {
    // ── تطبیق فازی: «منظورت … بود؟» ──
    for (const t of ts) {
      if (t.length < 4) continue;
      let best: BookWord | null = null, bd = 3;
      for (const w of bookWords()) {
        const d = levenshtein(t, w.en.toLowerCase());
        if (d < bd) { bd = d; best = w; }
      }
      if (best && bd <= 2) {
        return {
          text: `🔍 منظورت «${best.en}» بود؟\nمعنی: ${best.fa}\nتلفظ: ${best.ph}\nمثال: ${best.exEn}\n(${best.exFa})\n📚 از ${best.bookFa}`,
          speakEn: best.en,
          link: { href: `/learn/${lessonId(best.level, best.pos)}`, label: "درس مربوطه 📖" },
          chips: ["یه کلمه دیگه 🎲", "از من آزمون بگیر 📝"],
        };
      }
    }
    return null;
  }

  const parts: string[] = [];
  if (words.length) {
    parts.push(`📖 واژهٔ کتاب\n${words.map((w) => `• ${w.emoji} ${w.en} = ${w.fa} (${w.ph})\n  ${w.exEn}\n  ${w.exFa}\n  📚 ${w.bookFa}`).join("\n")}`);
  }
  if (packs.length) {
    parts.push(`📦 واژهٔ موضوعی\n${packs.map((w) => `• ${w.emoji} ${w.en} = ${w.fa} (${w.ph})\n  ${w.exEn}`).join("\n")}`);
  }
  if (cards.length) {
    parts.push(`🧠 گرامر\n${cards.map((g) => `• ${g.titleFa} (${g.titleEn})\n  ${g.formula}\n  ${g.examples[0]?.en ?? ""}`).join("\n")}`);
  }
  if (tenses.length) {
    parts.push(`🕰️ زمان\n${tenses.map((t) => `• ${t.emoji} ${t.fa} (${t.en})\n  ${t.formula.pos}\n  ${t.examples[0]?.en ?? ""}`).join("\n")}`);
  }
  if (irregulars.length) {
    parts.push(`📕 فعل بی‌قاعده\n${irregulars.map((v) => `• ${v.b} → ${v.p} → ${v.pp} = ${v.fa}`).join("\n")}`);
  }
  if (idioms.length) {
    parts.push(`🧩 اصطلاح\n${idioms.map((i) => `• ${i.en} = ${i.fa}\n  ${i.exEn}\n  ${i.exFa}`).join("\n")}`);
  }
  if (phrasals.length) {
    parts.push(`🔗 فعل عبارتی\n${phrasals.map((p) => `• ${p.en} = ${p.fa} (${p.meaning})\n  ${p.exEn}`).join("\n")}`);
  }
  if (collocations.length) {
    parts.push(`🧱 هم‌نشینی\n${collocations.map((c) => `• ${c.en} = ${c.fa}\n  ${c.exEn}`).join("\n")}`);
  }
  if (pairs.length) {
    parts.push(`🔀 تفاوت دو کلمه\n${pairs.map((p) => `• ${p.a.w} = ${p.a.fa} / ${p.b.w} = ${p.b.fa}\n  ${p.tip}`).join("\n")}`);
  }
  if (linking.length) {
    parts.push(`🔗 کلمهٔ ربط\n${linking.map((l) => `• ${l.word} = ${l.fa}\n  ${l.exEn}`).join("\n")}`);
  }
  if (phrases.length) {
    parts.push(`🗣️ جملهٔ کاربردی\n${phrases.map((p) => `• ${p.en}\n  ${p.fa}`).join("\n")}`);
  }
  if (sitLines.length) {
    parts.push(`🎭 موقعیت «${sitLines[0].titleFa}»\n${sitLines.map((l) => `• ${l.en}\n  ${l.fa}`).join("\n")}`);
  }
  if (mistakes.length) {
    parts.push(`🚫 اشتباه رایج\n${mistakes.map((m) => `❌ ${m.wrong}\n✅ ${m.right}\n  ${m.fa}`).join("\n")}`);
  }
  if (funcs.length) {
    parts.push(`🎭 جملهٔ آماده\n${funcs.map((f) => `• ${f.fa}: ${f.neutral}`).join("\n")}`);
  }
  if (talk.length) {
    parts.push(`💬 گفت‌وگوی روزمره\n${talk.map((s) => `❓ ${s.qEn}\n✅ ${s.aEn}`).join("\n")}`);
  }
  if (tips.length) {
    parts.push(`💡 نکتهٔ یادگیری\n${tips.map((t) => `• ${t.t}: ${t.d}`).join("\n")}`);
  }
  if (methods.length) {
    parts.push(`🧠 روش یادگیری\n${methods.map((m) => `• ${m.fa}: ${m.steps[0]} (${m.time})`).join("\n")}`);
  }

  const speakEn = words[0]?.exEn ?? packs[0]?.exEn ?? idioms[0]?.exEn ?? phrasals[0]?.exEn ?? collocations[0]?.exEn ?? phrases[0]?.en ?? talk[0]?.qEn;
  const link = words.length ? { href: `/learn/${lessonId(words[0].level, words[0].pos)}`, label: "درس مربوطه 📖" }
    : idioms.length ? { href: "/idioms", label: "همهٔ اصطلاح‌ها" }
    : phrasals.length ? { href: "/phrasal-verbs", label: "همهٔ فعل‌های عبارتی" }
    : collocations.length ? { href: "/collocations", label: "همهٔ هم‌نشینی‌ها" }
    : phrases.length ? { href: "/phrases", label: "همهٔ جمله‌ها" }
    : sitLines.length ? { href: `/situations#${sitLines[0].id}`, label: "همهٔ جمله‌های موقعیت" }
    : methods.length ? { href: "/methods", label: "همهٔ روش‌های یادگیری" }
    : { href: "/search", label: "جست‌وجوی کامل" };

  return {
    text: `🔎 از همهٔ بخش‌ها گشتم؛ این‌ها را پیدا کردم:\n\n${parts.slice(0, 6).join("\n\n")}`,
    speakEn,
    link,
    chips: ["مثال بیشتر 📚", "از من آزمون بگیر 📝", "یه کلمه دیگه 🎲"],
  };
}