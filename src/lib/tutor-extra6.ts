import type { TutorReply } from "./tutor";
import { SMALL_TALK, smallTalkPick, smallTalkByTopic } from "./small-talk";
import { FUNCTIONS, findFunction } from "./functions";
import { STRESS_RULES, stressFor } from "./stress-rules";
import { LINKING_WORDS } from "./linking-words";
import { findConfusingPair } from "./confusing-words";
import { METHODS, type Method } from "./methods";
import { faNum } from "./fa-num";
import { IDIOMS } from "./idioms";
import { PHRASAL_VERBS } from "./phrasal-verbs";
import { COLLOCATIONS } from "./collocations";
import { PREPOSITIONS } from "./prepositions";
import { mistakesQuiz } from "./quiz-more";
import { checkSentence, courseNext } from "./tutor-check";

/**
 * سه مهارت تازه برای معلم: تمرین گفت‌وگوی روزمره، انتخاب لحن (رسمی/خودی) و تکیهٔ کلمه.
 * فقط وقتی جواب می‌دهد که کاربر صریحاً همین را بخواهد؛ در غیر این صورت null برمی‌گرداند
 * تا زنجیرهٔ intentهای موجود دست‌نخورده بماند.
 */
export function tutorExtra6(q: string): TutorReply | null {
  const raw = q.trim();
  if (!raw) return null;

  /* ---------- تصحیح جمله و قدم بعدی دوره ---------- */
  const pureEnglish = !/[\u0600-\u06FF]/.test(raw);
  const sentenceLike = pureEnglish &&
    /^(i|you|he|she|it|we|they|this|that|there|my|his|her|our|your|their)\b/i.test(raw.trim()) &&
    raw.trim().split(/\s+/).length >= 3;
  if (/درسته|صحیح|تصحیح|غلط|چک\s*[‌]?کن|correct|check\s+this/i.test(raw) || sentenceLike) {
    const c = checkSentence(raw);
    if (c) return c;
  }
  const cn = courseNext(raw);
  if (cn) return cn;

  /* ---------- کارت‌های تصادفی: اصطلاح، فعل عبارتی، هم‌نشینی، حرف اضافه، کلمهٔ ربط ---------- */
  const seed = [...raw].reduce((a, c) => a + c.charCodeAt(0), 0);
  const pickOne = <T,>(arr: T[]): T => arr[seed % arr.length];

  if (/اصطلاح|idiom/i.test(raw) && !/فرق|تفاوت/.test(raw)) {
    const i = pickOne(IDIOMS);
    return {
      text: `🧩 ${i.en} = ${i.fa}\nترجمهٔ تحت‌اللفظی: ${i.literal}\n\n${i.exEn}\n${i.exFa}`,
      speakEn: i.exEn,
      link: { href: "/idioms", label: "همهٔ اصطلاح‌ها" },
      chips: ["یه اصطلاح دیگه 🧩", "با آن جمله بساز ✍️", "از من آزمون بگیر 📝"],
    };
  }

  if (/فعل\s*عبارتی|phrasal/i.test(raw)) {
    const pv = pickOne(PHRASAL_VERBS);
    return {
      text: `🔗 ${pv.en} = ${pv.fa}\nمعنی: ${pv.meaning}\n\n${pv.exEn}\n${pv.exFa}`,
      speakEn: pv.exEn,
      link: { href: "/phrasal-verbs", label: "همهٔ فعل‌های عبارتی" },
      chips: ["فعل عبارتی بعدی 🔗", "با آن جمله بساز ✍️", "از من آزمون بگیر 📝"],
    };
  }

  if (/هم\s*[‌]?نشینی|collocation/i.test(raw)) {
    const c = pickOne(COLLOCATIONS);
    return {
      text: `🧱 ${c.en} = ${c.fa}\n\n${c.exEn}\n${c.exFa}${c.note ? `\n\n💡 ${c.note}` : ""}`,
      speakEn: c.exEn,
      link: { href: "/collocations", label: "همهٔ هم‌نشینی‌ها" },
      chips: ["هم‌نشینی بعدی 🧱", "با آن جمله بساز ✍️", "از من آزمون بگیر 📝"],
    };
  }

  if (/حرف\s*اضافه|preposition/i.test(raw)) {
    const pr = pickOne(PREPOSITIONS);
    return {
      text: `📍 ${pr.head} = ${pr.fa}\n${pr.exEn}\n${pr.exFa}${pr.wrong ? `\n❌ ${pr.wrong}` : ""}${pr.tip ? `\n💡 ${pr.tip}` : ""}`,
      speakEn: pr.exEn,
      link: { href: "/prepositions", label: "همهٔ حروف اضافه" },
      chips: ["حرف اضافهٔ بعدی 📍", "از من آزمون بگیر 📝", "مثال بیشتر 📚"],
    };
  }

  if (/کلمات?\s*ربط|linking\s*words?/i.test(raw)) {
    const l = pickOne(LINKING_WORDS);
    return {
      text: `🔗 ${l.word} = ${l.fa}\n${l.exEn}\n${l.exFa}`,
      speakEn: l.exEn,
      link: { href: "/linking-words", label: "همهٔ کلمات ربط" },
      chips: ["کلمهٔ ربط بعدی 🔗", "از من آزمون بگیر 📝", "فرق however و but"],
    };
  }

  /* ---------- تلفظ یک کلمهٔ انگلیسی ---------- */
  if (/تلفظ|pronounce|phonetic/i.test(raw)) {
    const en = raw.replace(/[\u0600-\u06FF]/g, " ")
      .match(/[A-Za-z][A-Za-z'’-]{2,}/g)?.filter((w) => !/^(?:pronounce|pronunciation|phonetic|phonetics|word|english)$/i.test(w)) ?? [];
    const word = en[0];
    if (word) {
      const rule = STRESS_RULES.find((r) => r.examples.some((e) => e.en.toLowerCase() === word.toLowerCase()));
      const ex = rule?.examples.find((e) => e.en.toLowerCase() === word.toLowerCase());
      const body = rule && ex
        ? `🔊 ${ex.stress}\n(${ex.en} = ${ex.fa})\n\nقاعده: ${rule.title} — ${rule.ruleFa}\n\n${rule.examples.slice(0, 3).map((e) => `• ${e.stress} (${e.fa})`).join("\n")}`
        : `🔊 «${word}»\nتکیه را روی هجای اصلی بگذار و بقیه را کوتاه‌تر بخوان. دکمهٔ پخش را بزن، سه بار تکرار کن: آهسته، معمولی، سریع.`;
      return {
        text: body,
        speakEn: word,
        link: { href: "/pronunciation", label: "تمرین تلفظ 🔊" },
        chips: ["🎯 جفت‌های کمینه", "🎵 تکیه و آهنگ", "از من آزمون بگیر 📝"],
      };
    }
  }

  /* ---------- آزمون سریع و دیکته ---------- */
  if (/آزمون|کوییز|quiz|تست/i.test(raw) && !/دیکته|dictation/i.test(raw)) {
    const qs = mistakesQuiz(5);
    return {
      text: `📝 آزمون سریع: ${faNum(qs.length)} سؤال. جملهٔ درست را انتخاب کن؛ بعد از هر جواب توضیح می‌بینی.`,
      startQuiz: qs,
      link: { href: "/review", label: "آزمون‌های بیشتر 📝" },
      chips: ["آزمون دیگه 📝", "دیکته بگیر 🎧", "روش یادگیری 🧠"],
    };
  }

  if (/دیکته|dictation|املا/i.test(raw)) {
    return {
      text: "🎧 دیکته: یک جملهٔ کوتاه پخش می‌شود؛ هرچه شنیدی بنویس، بعد با متن اصلی مقایسه کن. ۵ جمله در هر دور کافی است — کیفیت مهم‌تر از تعداد است.",
      link: { href: "/dictation", label: "شروع دیکته 🎧" },
      chips: ["دیکته بگیر 🎧", "تمرین شنیداری 🎧", "روش یادگیری 🧠"],
    };
  }

  /* ---------- معنی عبارت چندکلمه‌ای (اصطلاح، فعل عبارتی، هم‌نشینی) ---------- */
  const enPhrases = (raw.match(/[A-Za-z][A-Za-z' -]{3,}/g) ?? []).map((x) => x.trim().toLowerCase());
  const phrase = enPhrases.sort((a, b) => b.length - a.length)[0] ?? "";
  if (phrase && phrase.split(/\s+/).length >= 2) {
    const wantsMeaning = /معنی|یعنی|چی\s*[‌]?می\s*[‌]?شه|what does|meaning/i.test(raw) || raw.toLowerCase() === phrase;
    if (wantsMeaning) {
      const idm = IDIOMS.find((i) => i.en.toLowerCase() === phrase);
      if (idm) {
        return {
          text: `🧩 ${idm.en} = ${idm.fa}\nترجمهٔ تحت‌اللفظی: ${idm.literal}\n\n${idm.exEn}\n${idm.exFa}`,
          speakEn: idm.exEn,
          link: { href: "/idioms", label: "همهٔ اصطلاح‌ها" },
          chips: ["مثال بیشتر 📚", "از من آزمون بگیر 📝", "یه اصطلاح دیگه 🧩"],
        };
      }
      const pv = PHRASAL_VERBS.find((p) => p.en.toLowerCase() === phrase);
      if (pv) {
        return {
          text: `🔗 ${pv.en} = ${pv.fa}\nمعنی: ${pv.meaning}\n\n${pv.exEn}\n${pv.exFa}`,
          speakEn: pv.exEn,
          link: { href: "/phrasal-verbs", label: "همهٔ فعل‌های عبارتی" },
          chips: ["مثال بیشتر 📚", "با آن جمله بساز ✍️", "از من آزمون بگیر 📝"],
        };
      }
      const col = COLLOCATIONS.find((c) => c.en.toLowerCase() === phrase);
      if (col) {
        return {
          text: `🧱 ${col.en} = ${col.fa}\n\n${col.exEn}\n${col.exFa}${col.note ? `\n\n💡 ${col.note}` : ""}`,
          speakEn: col.exEn,
          link: { href: "/collocations", label: "همهٔ هم‌نشینی‌ها" },
          chips: ["هم‌نشینی‌های این فعل 🧱", "از من آزمون بگیر 📝", "مثال بیشتر 📚"],
        };
      }
    }
  }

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

  /* ---------- روش یادگیری ---------- */
  if (/روش\s*[‌]?\s*(?:یادگیری|مطالعه|حفظ)|چطور (?:حفظ|یاد بگیرم|درس بخونم)|چرا یادم می\s*[‌]?\s*(?:ره|رود)|فراموش می\s*[‌]?\s*کنم|تکنیک مطالعه|study (?:method|technique)|یادگیری مؤثر|یادگیری موثر/.test(raw)) {
    const pick = (re: RegExp): Method | undefined => METHODS.find((m) => re.test(m.id) || re.test(m.title) || re.test(m.fa));
    const generic = /^(?:روش\s*[‌]?\s*(?:یادگیری|مطالعه)|تکنیک مطالعه|study (?:method|technique))[؟?!. ]*$/.test(raw);
    if (generic) {
      const top = METHODS.slice(0, 8).map((x) => `• ${x.emoji} ${x.fa} — ${x.time}`).join("\n");
      return {
        text: `🧠 ${METHODS.length} روش علمی یادگیری داریم. هشت روش پایه:\n${top}\n\nبگو مشکلت چیست (حفظ کردن، تلفظ، شنیدن، نوشتن، صحبت) تا روش دقیقش را با گام‌ها بدهم.`,
        link: { href: "/methods", label: `${METHODS.length} روش یادگیری با گام‌ها` },
        chips: ["چطور حفظ کنم؟ 🧠", "تلفظ را چطور تمرین کنم؟ 🎧", "روان صحبت کردن 🗣️"],
      };
    }
    const m =
      (/حفظ|فراموش|یادم می/.test(raw) && pick(/srs|bedsrs|recall/)) ||
      (/تلفظ|لهجه/.test(raw) && pick(/shadowing|record/)) ||
      (/گوش|شنیدن/.test(raw) && pick(/predict|narrow/)) ||
      (/نوشت/.test(raw) && pick(/journal|backtrans/)) ||
      (/صحبت|روان|حرف بزن/.test(raw) && pick(/oneminute|selftalk/)) ||
      (/واژه|کلمه/.test(raw) && pick(/chunks|vnotebook|collofirst/)) ||
      METHODS[raw.length % METHODS.length];
    const steps = m.steps.map((st, i) => `${i + 1}) ${st}`).join("\n");
    return {
      text: `🧠 ${m.emoji} ${m.fa} (${m.title})\n${m.why}\n\nگام‌ها:\n${steps}\n\n⏱️ ${m.time}\n⚠️ اشتباه رایج: ${m.pitfall}`,
      link: { href: "/methods", label: `${METHODS.length} روش یادگیری` },
      chips: ["یک روش دیگر 🧠", "برنامه امروز 📅", "از من آزمون بگیر 📝"],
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
