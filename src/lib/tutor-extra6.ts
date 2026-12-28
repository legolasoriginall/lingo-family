import type { TutorReply } from "./tutor";
import { SMALL_TALK, smallTalkPick, smallTalkByTopic } from "./small-talk";
import { FUNCTIONS, findFunction } from "./functions";
import { STRESS_RULES, stressFor } from "./stress-rules";
import { LINKING_WORDS } from "./linking-words";
import { findConfusingPair } from "./confusing-words";

/**
 * سه مهارت تازه برای معلم: تمرین گفت‌وگوی روزمره، انتخاب لحن (رسمی/خودی) و تکیهٔ کلمه.
 * فقط وقتی جواب می‌دهد که کاربر صریحاً همین را بخواهد؛ در غیر این صورت null برمی‌گرداند
 * تا زنجیرهٔ intentهای موجود دست‌نخورده بماند.
 */
export function tutorExtra6(q: string): TutorReply | null {
  const raw = q.trim();
  if (!raw) return null;

  /* ---------- تکیه و آهنگ ---------- */
  if (/تکیه|استرس کلمه|استرس کلمات|آهنگ جمله|آهنگ سؤال|آهنگ سوال|intonation|word stress/i.test(raw)) {
    const word = raw.replace(/[«»"'?؟!.,،:]/g, " ").split(/\s+/).find((w) => /^[a-zA-Z-]{3,}$/.test(w) && !/^(word|stress|intonation)$/i.test(w));
    const rule = word ? stressFor(word) : null;
    if (rule) {
      const ex = rule.examples.map((e) => `• ${e.stress} — ${e.fa}`).join("\n");
      return {
        text: `🎵 قاعدهٔ «${rule.title}»\n${rule.ruleFa}\n\n${ex}${rule.tip ? `\n\n💡 ${rule.tip}` : ""}\n\nبا دکمهٔ صدا گوش بده و هجای بزرگ را بلندتر بگو.`,
        speakEn: rule.examples[0]?.en,
        link: { href: "/stress", label: "همهٔ قواعد تکیه و آهنگ" },
        chips: ["آهنگ سؤال چطور است؟ 🎵", "مثال بیشتر 📚", "از من آزمون بگیر 📝"],
      };
    }
    const kindRules = /آهنگ|intonation/i.test(raw) ? STRESS_RULES.filter((r) => r.kind === "آهنگ") : [];
    if (kindRules.length) {
      const rows = kindRules.map((r) => `• ${r.title}: ${r.examples[0]?.stress} — ${r.ruleFa}`).join("\n");
      return {
        text: `🎵 آهنگ جمله، معنا را عوض می‌کند:\n${rows}`,
        speakEn: kindRules[0]?.examples[0]?.en,
        link: { href: "/stress", label: "همهٔ قواعد آهنگ" },
        chips: ["تکیهٔ important", "مثال بیشتر 📚", "از من آزمون بگیر 📝"],
      };
    }
    const sample = STRESS_RULES.slice(0, 6).map((r) => `• ${r.title}: ${r.examples[0]?.stress}`).join("\n");
    return {
      text: `🎵 تکیه، معنای کلمه را عوض می‌کند. شش قاعدهٔ پرکاربرد:\n${sample}\n\nاسم کلمه‌ات را بنویس (مثلاً «تکیهٔ education») تا قاعدهٔ دقیقش را بگویم.`,
      link: { href: "/stress", label: `${STRESS_RULES.length} قاعدهٔ تکیه و آهنگ` },
      chips: ["تکیهٔ important", "آهنگ سؤال چطور است؟ 🎵", "تلفظش 🔊"],
    };
  }

  /* ---------- فرق دو کلمهٔ گیج‌کننده (affect / effect) ---------- */
  const cp = findConfusingPair(raw);
  if (cp) {
    return {
      text: `🔀 ${cp.a.w} یا ${cp.b.w}؟\n\n• ${cp.a.w} = ${cp.a.fa}\n  ${cp.a.exEn}\n  ${cp.a.exFa}\n• ${cp.b.w} = ${cp.b.fa}\n  ${cp.b.exEn}\n  ${cp.b.exFa}\n\n💡 ${cp.tip}`,
      speakEn: cp.a.exEn,
      link: { href: "/confusing-words", label: "همهٔ جفت‌های گیج‌کننده" },
      chips: ["مثال بیشتر 📚", "از من آزمون بگیر 📝", "تفاوت however و but"],
    };
  }

  /* ---------- فرق دو کلمهٔ ربط (however / but) ---------- */
  if (/فرق|تفاوت|difference/i.test(raw)) {
    const tokens: string[] = raw.toLowerCase().match(/[a-z][a-z-]{1,19}/g) ?? [];
    const hits = LINKING_WORDS.filter((l) => tokens.includes(l.word.toLowerCase()));
    if (hits.length >= 1) {
      const rows = hits.slice(0, 3).map((l) => `• ${l.word} (${l.cat} • ${l.register}) = ${l.fa}\n  ${l.exEn}\n  ${l.exFa}${l.tip ? `\n  💡 ${l.tip}` : ""}`).join("\n\n");
      return {
        text: `🔗 ${rows}\n\nهر دو درست‌اند؛ تفاوتشان در «نقش» و «لحن» است: اما/ولی → but، با این حال → however.`,
        speakEn: hits[0]?.exEn,
        link: { href: "/linking-words", label: `${LINKING_WORDS.length} کلمهٔ ربط` },
        chips: ["مثال بیشتر 📚", "از من آزمون بگیر 📝", "کلمات ربط 🔗"],
      };
    }
  }

  /* ---------- لحن و جملهٔ مؤدبانه ---------- */
  const wantsTone =
    /مؤدب|مودب|رسمی|خودی|محاوره|لحن|how (?:can|do) i say/i.test(raw) ||
    /چی بگم وقتی|چی بگویم وقتی|چطور بگم وقتی/.test(raw);
  if (wantsTone) {
    const fn = findFunction(raw);
    if (fn) {
      return {
        text: `🎭 «${fn.fa}» در سه لحن:\n\n🎩 رسمی: ${fn.formal}\n🙂 معمولی: ${fn.neutral}\n👕 خودی: ${fn.casual}${fn.tip ? `\n\n💡 ${fn.tip}` : ""}`,
        speakEn: fn.neutral,
        link: { href: "/functions", label: "همهٔ کارکردها در سه لحن" },
        chips: ["یک لحن دیگر 🎭", "مثال در جمله 📚", "با من نقش‌بازی کن 🎬"],
      };
    }
    if (!/مؤدب|مودب|رسمی|خودی|محاوره|لحن/i.test(raw)) return null;
    const cats = [...new Set(FUNCTIONS.map((f) => f.cat))].slice(0, 8).join(" • ");
    return {
      text: `🎭 برای هر کاری یک جملهٔ آماده هست: ${cats}…\nبگو چه کاری می‌خواهی (مثلاً «عذرخواهی مؤدبانه» یا «رد کردن دعوت») تا سه لحنش را بدهم.`,
      link: { href: "/functions", label: `${FUNCTIONS.length} کارکرد زبان` },
      chips: ["عذرخواهی مؤدبانه", "رد کردن دعوت", "شکایت رسمی"],
    };
  }

  /* ---------- گفت‌وگوی روزمره ---------- */
  if (/small.?talk|گفت.?وگوی روزمره|مکالمهٔ روزمره|مکالمه روزمره|چی بگم وقتی|با من گفتگو|با من حرف بزن|تمرین مکالمهٔ کوتاه/i.test(raw)) {
    const item = smallTalkByTopic(raw) ?? smallTalkPick(raw);
    return {
      text: `💬 یک سؤال واقعی از مکالمهٔ روزمره (${item.cat} • ${item.level}):\n\n❓ ${item.qEn}\n(${item.qFa})\n\nاول خودت بلند جواب بده؛ بعد پاسخ مدل:\n✅ ${item.aEn}\n(${item.aFa})${item.tip ? `\n\n💡 ${item.tip}` : ""}`,
      speakEn: item.qEn,
      link: { href: "/small-talk", label: `${SMALL_TALK.length} گفت‌وگوی روزمره` },
      chips: ["یک سؤال دیگر 💬", "موضوع خانواده 👨‍👩‍👧", "با من نقش‌بازی کن 🎬"],
    };
  }

  return null;
}
