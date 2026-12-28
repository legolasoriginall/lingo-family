import type { TutorReply } from "./tutor";
import { MISTAKES } from "./mistakes";
import { COURSE_STEPS, COURSE_STAGES } from "./course";
import { faNum } from "./fa-num";

type Fix = { wrong: string; right: string; why: string };

const IRREGULAR_PAST: Record<string, string> = {
  went: "go", saw: "see", had: "have", did: "do", made: "make", took: "take",
  came: "come", got: "get", said: "say", told: "tell", ate: "eat", gave: "give",
  wrote: "write", spoke: "speak", knew: "know", thought: "think", bought: "buy",
};


/** سوم‌شخص مفرد: go→goes، study→studies، watch→watches */
function thirdPerson(v: string): string {
  const w = v.toLowerCase();
  if (w === "have") return "has";
  if (/(s|sh|ch|x|z|o)$/.test(w)) return w + "es";
  if (/[^aeiou]y$/.test(w)) return w.slice(0, -1) + "ies";
  return w + "s";
}

/** برگرداندن سوم‌شخص به شکل پایه: goes→go، studies→study، watches→watch */
function baseForm(v: string): string {
  const w = v.toLowerCase();
  if (/ies$/.test(w)) return w.slice(0, -3) + "y";
  if (/(ches|shes|xes|sses|zes|oes)$/.test(w)) return w.slice(0, -2);
  if (/s$/.test(w)) return w.slice(0, -1);
  return w;
}

const UNCOUNTABLE: [RegExp, string, string][] = [
  [/\bpeoples\b/gi, "people", "people خودش جمع است."],
  [/\binformations\b/gi, "information", "information غیرقابل شمارش است."],
  [/\badvices\b/gi, "advice", "advice غیرقابل شمارش است."],
  [/\bhomeworks\b/gi, "homework", "homework غیرقابل شمارش است."],
  [/\bfurnitures\b/gi, "furniture", "furniture غیرقابل شمارش است."],
  [/\bequipments\b/gi, "equipment", "equipment غیرقابل شمارش است."],
  [/\bmoneys\b/gi, "money", "money غیرقابل شمارش است."],
  [/\bnews are\b/gi, "news is", "news مفرد است."],
  [/\bevery peoples\b/gi, "every person", "every + اسم مفرد."],
];

/** بررسی جملهٔ انگلیسی کاربر با قواعد پرتکرار فارسی‌زبان‌ها. */
export function checkSentence(raw: string): TutorReply | null {
  const english = (raw.match(/[A-Za-z][A-Za-z0-9' ,.;:!?-]{5,}/g) ?? [])
    .map((s) => s.trim())
    .sort((a, b) => b.length - a.length)[0];
  if (!english || english.split(/\s+/).length < 3) return null;

  const original = english.replace(/\s+/g, " ").trim();
  let fixed = original;
  const fixes: Fix[] = [];

  const apply = (re: RegExp, replacement: string | ((...args: string[]) => string), why: string) => {
    if (!re.test(fixed)) return;
    const before = fixed;
    fixed = typeof replacement === "string" ? fixed.replace(re, replacement) : fixed.replace(re, replacement as (...args: string[]) => string);
    if (fixed !== before) fixes.push({ wrong: before, right: fixed, why });
  };

  for (const m of MISTAKES) {
    const wrong = m.wrong.replace(/[.!?]$/, "").toLowerCase();
    if (wrong.length < 6) continue;
    if (fixed.toLowerCase().includes(wrong)) {
      const re = new RegExp(`\\b${wrong.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
      apply(re, m.right.replace(/[.!?]$/, ""), m.fa);
    }
  }

  for (const [re, right, why] of UNCOUNTABLE) apply(re, right, why);

  apply(/\b(he|she|it)\s+(don't|do not)\b/gi, "$1 doesn't", "سوم‌شخص مفرد با doesn't می‌آید.");
  apply(/\b(he|she|it)\s+(have)\b/gi, "$1 has", "سوم‌شخص مفرد: has.");
  apply(/\b(he|she|it)\s+(go|like|want|need|make|take|play|study|watch|work|live|eat|come|know|think)\b/gi, (_m: string, p1: string, p2: string) => `${p1} ${thirdPerson(p2)}`, "سوم‌شخص مفرد به فعل s می‌گیرد (go→goes، study→studies).");
  apply(/\b(I|you|we|they)\s+(goes|likes|wants|needs|makes|takes|plays|studies|watches|works|lives)\b/gi, (_m: string, p1: string, p2: string) => `${p1} ${baseForm(p2)}`, "با I/you/we/they فعل بدون s است.");
  apply(/\b(they|we|you)\s+was\b/gi, (_m: string, p1: string) => `${p1} were`, "با they/we/you فعل were می‌آید.");
  apply(/\b(he|she|it)\s+were\b/gi, (_m: string, p1: string) => `${p1} was`, "با he/she/it فعل was می‌آید.");
  apply(/\bI\s+were\b/g, "I was", "با I فعل was می‌آید.");
  apply(/\bdidn't\s+(\w+ed|went|saw|had|did|made|took|came|got|said|told)\b/gi, (_m: string, v: string) => `didn't ${IRREGULAR_PAST[v.toLowerCase()] ?? v.replace(/ed$/, "")}`, "بعد از didn't فعل ساده می‌آید.");
  apply(/\bmore\s+(better|worse|easier|bigger|faster|taller|older)\b/gi, "$1", "خود صفت تفضیلی است؛ more لازم ندارد.");
  apply(/\bthe\s+most\s+(easiest|best|worst|biggest|fastest)\b/gi, "the $1", "صفت عالی است؛ most لازم ندارد.");
  apply(/\ba\s+([aeiou]\w+)/g, "an $1", "قبل از صدای واکه an می‌آید.");
  apply(/\ban\s+([^aeiou\s]\w*)/g, "a $1", "قبل از صدای همخوان a می‌آید.");
  apply(/\b(don't|doesn't|didn't|can't|won't)\s+(\w+)\s+(no|nothing|nobody)\b/gi, "$1 $2 anything", "در انگلیسی معیار دو منفی نمی‌آید.");
  apply(/\bsince\s+(\d+|two|three|four|five|ten)\s+(years?|months?|weeks?|days?|hours?)\b/gi, "for $1 $2", "برای مدت از for استفاده کن.");
  apply(/\bI\s+am\s+(go|come|eat|study|work|play|read|write)\b/gi, "I am $1ing", "حال استمراری: am + ing.");
  apply(/\bI\s+have\s+(\d+)\s+years?\b/gi, "I am $1 years old", "سن با am گفته می‌شود.");
  apply(/\bhow much\s+(years|people|books|friends|days|hours)\b/gi, "how many $1", "قابل شمارش با how many.");
  apply(/\bin\s+(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/g, "on $1", "روزهای هفته با on می‌آیند.");
  apply(/\bin the weekend\b/gi, "at the weekend", "آخر هفته با at the weekend.");
  apply(/\bmarried with\b/gi, "married to", "married to درست است.");
  apply(/\bdiscuss about\b/gi, "discuss", "discuss مفعول مستقیم می‌گیرد.");
  apply(/\bexplain me\b/gi, "explain to me", "explain ... to somebody.");
  apply(/\bmake a photo\b/gi, "take a photo", "عکس گرفتن با take.");
  apply(/\bopen the light\b/gi, "turn on the light", "روشن کردن چراغ با turn on.");
  apply(/\bclose the light\b/gi, "turn off the light", "خاموش کردن چراغ با turn off.");
  apply(/\b(very|too)\s+much\s+(like|love)\b/gi, "$2 very much", "very much بعد از فعل می‌آید.");

  const notes: string[] = [];
  if (fixes.length === 0 && /^[a-z]/.test(fixed)) {
    fixed = fixed.charAt(0).toUpperCase() + fixed.slice(1);
    fixes.push({ wrong: original, right: fixed, why: "جمله با حرف بزرگ شروع می‌شود." });
  }
  if (fixes.some((f) => f.why.includes("برای مدت از for"))) {
    notes.push("با for/since معمولاً حال کامل طبیعی‌تر است: I have lived here for two years.");
  }
  if (fixes.length && !/[.!?]$/.test(fixed)) {
    fixed = fixed + ".";
    notes.push("نقطهٔ پایان جمله را فراموش نکن.");
  }

  const unique = fixes.slice(0, 4);
  if (unique.length === 0 && notes.length === 0) {
    return {
      text: `✅ از نظر ساختارهای پرتکرار ایرادی ندیدم:\n«${original}»\n\nبرای بررسی کامل‌تر (امل، واژه، لحن) از صفحهٔ بررسی نوشته استفاده کن. اگر جمله را در موقعیت واقعی هم بگویی، سریع‌تر تثبیت می‌شود.`,
      speakEn: original,
      link: { href: "/writing-check", label: "بررسی کامل نوشته ✍️" },
      chips: ["جملهٔ دیگری چک کن ✍️", "فرق affect و effect", "روش یادگیری 🧠"],
    };
  }

  const lines = unique.map((f, i) => `${i + 1}) ❌ ${f.wrong}\n   ✅ ${f.right}\n   💡 ${f.why}`).join("\n\n");
  const noteBlock = notes.length ? `\n\n📝 ${notes.join("\n📝 ")}` : "";
  return {
    text: `✍️ چند نکته در جمله‌ات دیدم:\n\n${lines}${noteBlock}\n\n📌 نسخهٔ اصلاح‌شده:\n${fixed}`,
    speakEn: fixed,
    link: { href: "/writing-check", label: "بررسی کامل نوشته ✍️" },
    chips: ["جملهٔ دیگری چک کن ✍️", "اشتباه‌های رایج 🚫", "از من آزمون بگیر 📝"],
  };
}

/** پیشنهاد قدم بعدی از دورهٔ ۱۲۰ گامی. */
export function courseNext(raw: string): TutorReply | null {
  if (!/قدم بعدی|از کجا شروع|چی بخونم|چی بخوانم|next step|برنامهٔ دوره|دورهٔ صفر|صفر تا/.test(raw)) return null;
  const first = COURSE_STEPS[0];
  const stages = COURSE_STAGES.slice(0, 4).map((s) => `• ${s.emoji} مرحلهٔ ${faNum(s.n)} (${s.cefr}) — ${s.title}`).join("\n");
  return {
    text: `🗺️ دورهٔ ${faNum(COURSE_STEPS.length)} گامی، ${faNum(COURSE_STAGES.length)} مرحله از صفر تا C1:\n${stages}\n…\n\nقدم اول: «${first.fa}» — ${first.goal}\nمعیار موفقیت: ${first.test}\n\nاگر سطحت را نمی‌دانی، اول سطح‌سنجی بده تا از مرحلهٔ درست شروع کنی.`,
    link: { href: "/course", label: "دورهٔ ۱۲۰ گامی 🗺️" },
    chips: ["سطح‌سنجی 📍", "قدم بعدی 🚀", "برنامهٔ امروز 📅"],
  };
}
