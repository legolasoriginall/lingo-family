/**
 * دور شانزدهم معلم هوشمند — «مسیر تمرین موضوعی».
 * کاربر هر موضوع یادگیری را که نام ببرد و بپرسد «چطور تمرین کنم؟» یا «برنامه بده»،
 * معلم یک مسیر سه‌قدمی می‌سازد: یک نکتهٔ کلیدی از میان همهٔ نکته‌ها + یک عبارت/اصطلاح
 * مرتبط از بانک جمله‌ها و اصطلاح‌ها + یادآور مرور فاصله‌دار.
 * این ماژول «دیرهنگام» و پس از دور پانزدهم صدا زده می‌شود و فقط روی درخواست صریح
 * تمرین/برنامه + وجود یک واژهٔ موضوعی فعال می‌شود تا plannerها و intentهای خاص را نبلعد.
 */
import { ESSENTIAL_PHRASES, type Phrase } from "./essential-phrases";
import { MORE_PHRASES } from "./essential-phrases-more";
import { MORE2_PHRASES } from "./essential-phrases-more2";
import { IDIOMS, type Idiom } from "./idioms";
import { searchTopicTips, TOPIC_AVOID } from "./tutor-round15";
import type { TutorReply } from "./tutor";

/** درخواست صریح تمرین/برنامه‌ریزی برای یک موضوع. */
const PRACTICE_INTENT = /تمرین|برنامه|پلن|مسیر|روتین|قدم|شروع|چی کار کنم|چیکار کنم|از کجا/;
/** پرسش‌هایی که به plannerهای روزانه/هفتگی تعلق دارند و نباید اینجا گرفته شوند. */
const PLANNER = /هفتگی|هفته|امروز|روزانه|فردا|ماهانه|این ماه|جدول/;

const ALL_PHRASES: Phrase[] = [...ESSENTIAL_PHRASES, ...MORE_PHRASES, ...MORE2_PHRASES];

function bestPhrase(tokens: string[]): Phrase | null {
  let best: Phrase | null = null;
  let bestScore = 0;
  for (const p of ALL_PHRASES) {
    const hay = `${p.en} ${p.fa} ${p.cat}`;
    const sc = tokens.reduce((n, tok) => n + (hay.includes(tok) ? 1 : 0), 0);
    if (sc > bestScore) {
      bestScore = sc;
      best = p;
    }
  }
  return bestScore > 0 ? best : null;
}

function bestIdiom(tokens: string[]): Idiom | null {
  let best: Idiom | null = null;
  let bestScore = 0;
  for (const i of IDIOMS) {
    const hay = `${i.en} ${i.fa} ${i.literal}`;
    const sc = tokens.reduce((n, tok) => n + (hay.includes(tok) ? 1 : 0), 0);
    if (sc > bestScore) {
      bestScore = sc;
      best = i;
    }
  }
  return bestScore > 0 ? best : null;
}

export function tutorRound16(raw: string): TutorReply | null {
  const q = raw.trim();
  if (!q || TOPIC_AVOID.test(q) || !PRACTICE_INTENT.test(q) || PLANNER.test(q)) return null;

  const r = searchTopicTips(q);
  if (!r) return null;

  const top = r.tips[0];
  if (!top) return null;

  const steps: string[] = [`1️⃣ بشناس: ${top.e} ${top.t} — ${top.d}`];

  const phrase = bestPhrase(r.tokens);
  const idiom = phrase ? null : bestIdiom(r.tokens);

  if (phrase) {
    steps.push(`2️⃣ تمرین کن: جملهٔ «${phrase.en}» (${phrase.fa}) را بلند بگو و امروز در یک مکالمه یا نوشته به کار ببر.`);
  } else if (idiom) {
    steps.push(`2️⃣ تمرین کن: عبارت «${idiom.en}» یعنی «${idiom.fa}»؛ یک جملهٔ تازهٔ خودت با آن بساز و بلند بگو.`);
  } else if (r.tips[1]) {
    steps.push(`2️⃣ تمرین کن: ${r.tips[1].e} ${r.tips[1].t} — ${r.tips[1].d}`);
  } else {
    steps.push("2️⃣ تمرین کن: ده دقیقه بلند دربارهٔ همین موضوع حرف بزن یا چند جمله انگلیسی بنویس.");
  }

  steps.push("3️⃣ تثبیت کن: فردا و سه روز بعد همین موضوع را کوتاه مرور کن (مرور فاصله‌دار).");

  return {
    text: `🗺️ مسیر تمرین برای «${r.label}»:\n\n${steps.join("\n\n")}\n\nبگو «نکته» تا نکته‌های بیشتری از این موضوع بگیری، یا موضوع دیگری را نام ببر.`,
    link: { href: "/tips", label: "همهٔ نکته‌ها 💡" },
    chips: [`💡 نکته‌های ${r.label}`, "📅 برنامه امروز", "از من آزمون بگیر 📝"],
  };
}
