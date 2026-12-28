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

/** واژه‌های انگلیسیِ پرسش (۳ حرف یا بیشتر) برای جست‌وجوی سراسری. */
function tokens(raw: string): string[] {
  return (raw.toLowerCase().match(/[a-z][a-z'-]{2,}/g) ?? []).slice(0, 4);
}

/**
 * جست‌وجوی سراسری معلم: وقتی هیچ intentی جواب نمی‌دهد، از همهٔ مجموعه‌های محتوا
 * (اصطلاح، فعل عبارتی، هم‌نشینی، اشتباه، روش یادگیری، گفت‌وگو…) نتیجه می‌دهد
 * تا پاسخ «نمی‌دانم» جای خود را به محتوای واقعی بدهد.
 */
export function universalSearch(q: string): TutorReply | null {
  const raw = q.trim();
  if (!raw) return null;
  const ts = tokens(raw);
  if (!ts.length) return null;
  const has = (text: string) => ts.some((t) => text.toLowerCase().includes(t));

  const idioms = IDIOMS.filter((i) => has(i.en) || has(i.fa)).slice(0, 3);
  const phrasals = PHRASAL_VERBS.filter((p) => has(p.en) || has(p.fa)).slice(0, 3);
  const collocations = COLLOCATIONS.filter((c) => has(c.en) || has(c.fa)).slice(0, 3);
  const linking = LINKING_WORDS.filter((l) => has(l.word) || has(l.fa)).slice(0, 3);
  const mistakes = MISTAKES.filter((m) => has(m.wrong) || has(m.right)).slice(0, 2);
  const methods = METHODS.filter((m) => has(m.title) || has(m.fa) || has(m.why)).slice(0, 2);
  const talk = SMALL_TALK.filter((s) => has(s.qEn) || has(s.aEn) || has(s.qFa)).slice(0, 2);
  const funcs = FUNCTIONS.filter((f) => has(f.neutral) || has(f.fa) || has(f.formal)).slice(0, 2);
  const pairs = CONFUSING_PAIRS.filter((p) => has(p.a.w) || has(p.b.w)).slice(0, 2);

  const total = idioms.length + phrasals.length + collocations.length + linking.length +
    mistakes.length + methods.length + talk.length + funcs.length + pairs.length;
  if (total === 0) return null;

  const parts: string[] = [];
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
  if (mistakes.length) {
    parts.push(`🚫 اشتباه رایج\n${mistakes.map((m) => `❌ ${m.wrong}\n✅ ${m.right}\n  ${m.fa}`).join("\n")}`);
  }
  if (funcs.length) {
    parts.push(`🎭 جملهٔ آماده\n${funcs.map((f) => `• ${f.fa}: ${f.neutral}`).join("\n")}`);
  }
  if (talk.length) {
    parts.push(`💬 گفت‌وگوی روزمره\n${talk.map((s) => `❓ ${s.qEn}\n✅ ${s.aEn}`).join("\n")}`);
  }
  if (methods.length) {
    parts.push(`🧠 روش یادگیری\n${methods.map((m) => `• ${m.fa}: ${m.steps[0]} (${m.time})`).join("\n")}`);
  }

  const speakEn = idioms[0]?.exEn ?? phrasals[0]?.exEn ?? collocations[0]?.exEn ?? talk[0]?.qEn;
  const link = idioms.length ? { href: "/idioms", label: "همهٔ اصطلاح‌ها" }
    : phrasals.length ? { href: "/phrasal-verbs", label: "همهٔ فعل‌های عبارتی" }
    : collocations.length ? { href: "/collocations", label: "همهٔ هم‌نشینی‌ها" }
    : methods.length ? { href: "/methods", label: "همهٔ روش‌های یادگیری" }
    : { href: "/search", label: "جست‌وجوی کامل" };

  return {
    text: `🔎 از همهٔ بخش‌ها گشتم؛ این‌ها را پیدا کردم:\n\n${parts.join("\n\n")}`,
    speakEn,
    link,
    chips: ["مثال بیشتر 📚", "از من آزمون بگیر 📝", "یه کلمه دیگه 🎲"],
  };
}
