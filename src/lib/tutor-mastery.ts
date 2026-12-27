import type { TutorOpts, TutorReplyFull } from "./tutor";
import { STATS, faNum } from "./stats";
import { CORE_WORDS } from "./core-words";
import { lintWriting } from "./writing-lint";
import { findGrammarCard } from "./grammar-plus";
import { MISTAKES } from "./mistakes";
import { buildWeeklyPlan, GOAL_LABEL, MINUTES_LABEL, type PlanGoal, type PlanMinutes } from "./study-planner";
import { pendingErrorCount } from "./tutor-round5";

/**
 * توانایی‌های تکمیلی «استاد هوهو» (دور چهارم):
 * ۱) گزارش پیشرفت واقعی خوانده‌شده از ذخیرهٔ مرورگر
 * ۲) تشخیص علت اشتباه (نه فقط تصحیح) + برگهٔ گرامر مرتبط
 * ۳) برنامهٔ هفتگی شخصی با بودجهٔ زمانی و هدف
 * ۴) ارتقای لحن و طبیعی‌سازی جمله
 * ۵) واژهٔ پیشرفتهٔ تازه با تلفظ و مثال
 * این ماژول پیش ازintentهای عمومی smartAnswer صدا زده می‌شود و هیچ‌کدام را سایه نمی‌اندازد.
 */

function safeJSON<T>(raw: string | null, fallback: T): T {
  try {
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function readState() {
  const known = safeJSON<string[]>(typeof localStorage === "undefined" ? null : localStorage.getItem("lf_core_known"), []);
  const done = safeJSON<Record<string, unknown>>(typeof localStorage === "undefined" ? null : localStorage.getItem("lf_done"), {});
  const profile = safeJSON<{ xp?: number; streak?: number; cefr?: string }>(typeof localStorage === "undefined" ? null : localStorage.getItem("lf_profile"), {});
  const leitner = safeJSON<Record<string, unknown>>(typeof localStorage === "undefined" ? null : localStorage.getItem("lf_leitner"), {});
  const daily = safeJSON<Record<string, unknown>>(typeof localStorage === "undefined" ? null : localStorage.getItem("lf_daily_done"), {});
  const learner = safeJSON<{ skills?: Record<string, { total?: number; correct?: number }> }>(
    typeof localStorage === "undefined" ? null : localStorage.getItem("lf_learner_profile"), {},
  );
  return {
    known: new Set(Array.isArray(known) ? known : []),
    done: Object.keys(done || {}).length,
    xp: profile.xp ?? 0,
    streak: profile.streak ?? 0,
    cefr: profile.cefr ?? "تعیین‌نشده",
    leitner: Object.keys(leitner || {}).length,
    daily: Object.keys(daily || {}).filter((k) => (daily as Record<string, unknown>)[k]).length,
    skills: learner.skills ?? {},
  };
}

const SKILL_FA: Record<string, string> = {
  vocab: "واژگان", grammar: "گرامر", spelling: "املای دشوار", pronunciation: "تلفظ",
  listening: "شنیداری", reading: "درک مطلب", writing: "نوشتار", usUk: "تفاوت US/UK",
  academic: "واژگان آکادمیک", connected: "گفتار پیوسته",
};

/* ---------------- ۱) گزارش پیشرفت ---------------- */

const REPORT_TRIGGER = /(?:گزارش\s*پیشرفت|آمار\s*(?:من|یادگیری)|پیشرفت\s*(?:من|م چطوره|م چقدره|چقدر کردم)|چقدر\s*(?:پیشرفت|یاد گرفتم)|عملکرد\s*من)/i;

function progressReport(raw: string, opts: TutorOpts): TutorReplyFull | null {
  if (!REPORT_TRIGGER.test(raw)) return null;
  const s = readState();
  const done = Math.max(s.done, Object.keys(opts.done ?? {}).length);
  const pct = STATS.lessons ? Math.round((done / STATS.lessons) * 100) : 0;
  const corePct = Math.round((s.known.size / CORE_WORDS.length) * 100);
  const skills = Object.entries(s.skills)
    .filter(([, v]) => (v.total ?? 0) >= 3)
    .map(([k, v]) => ({ k, pct: Math.round(((v.correct ?? 0) / (v.total ?? 0)) * 100), total: v.total ?? 0 }))
    .sort((a, b) => a.pct - b.pct);
  const strong = skills[skills.length - 1];
  const weak = skills[0];

  const lines = [
    `📊 گزارش پیشرفت تو تا همین لحظه:`,
    `🎯 سطح ثبت‌شده: ${opts.cefr || s.cefr}`,
    `⭐ ${faNum(s.xp)} XP • 🔥 استریک ${faNum(s.streak)} روز • 🗓️ ${faNum(s.daily)} مأموریت روزانه`,
    `📚 ${faNum(done)} از ${faNum(STATS.lessons)} درس (${faNum(pct)}٪)`,
    `💎 ${faNum(s.known.size)} از ${faNum(CORE_WORDS.length)} واژهٔ طلایی (${faNum(corePct)}٪)`,
    `🃏 ${faNum(s.leitner)} کارت وارد چرخهٔ لایتنر شده است`,
    `📓 ${faNum(pendingErrorCount(opts))} اشتباه در دفتر تو امروز آمادهٔ مرور است`,
  ];
  if (weak && strong) {
    lines.push(`📈 قوی‌ترین مهارت: ${SKILL_FA[strong.k] ?? strong.k} (${faNum(strong.pct)}٪)`);
    lines.push(`🎯 نقطهٔ تمرکز بعدی: ${SKILL_FA[weak.k] ?? weak.k} (${faNum(weak.pct)}٪ در ${faNum(weak.total)} سؤال)`);
    lines.push(`\nقدم بعدی: ۵ سؤال از «${SKILL_FA[weak.k] ?? weak.k}» بده و یک دیکتهٔ کوتاه بنویس تا این شکاف بسته شود.`);
  } else {
    lines.push(`\n💡 هنوز آزمون کافی ثبت نشده تا قوی‌ترین و ضعیف‌ترین مهارتت را دقیق بسنجم؛ امروز ۵ سؤال تطبیقی بده.`);
  }
  return {
    text: lines.join("\n"),
    link: { href: "/progress", label: "داشبورد کامل پیشرفت 📊" },
    chips: ["📅 مرور امروز", "📓 دفتر اشتباهاتم را مرور کن", "🧭 برنامه هفتگی بساز"],
    ctx: null,
  };
}

/* ---------------- ۲) تشخیص علت اشتباه ---------------- */

const WHY_TRIGGER = /(?:چرا\s*(?:اشتباه|غلط)|علت\s*(?:اشتباه|غلط)|اشتباه(?:م|م رو|م را)\s*چیه|کجای\s*(?:این\s*)?جمله\s*غلطه|تحلیل\s*غلط|توضیح\s*بده\s*چرا|why\s*(?:is|was)\s*(?:this|it)\s*wrong)/i;

function extractEnglish(raw: string): string {
  const m = raw.match(/[A-Za-z][A-Za-z'’\-0-9]*(?:[ \t,;:]+[A-Za-z0-9][A-Za-z'’\-0-9]*)*[.!?]?/g);
  return (m ?? []).map((x) => x.trim()).sort((a, b) => b.split(/\s+/).length - a.split(/\s+/).length)[0] ?? "";
}

function explainMistake(raw: string): TutorReplyFull | null {
  if (!WHY_TRIGGER.test(raw)) return null;
  const sentence = extractEnglish(raw);
  if (sentence.split(/\s+/).filter(Boolean).length < 2) {
    const top = MISTAKES.slice(0, 3).map((m) => `• ${m.wrong} → ${m.right} — ${m.tip}`).join("\n");
    return {
      text: `🔍 برای پیدا کردن «علت» اشتباه، جملهٔ انگلیسی را هم بفرست؛ مثلاً:\n«چرا اشتباه کردم: I am agree with you.»\n\nسه اشتباهی که فارسی‌زبانان خیلی مرتکب می‌شوند:\n${top}`,
      link: { href: "/mistakes", label: `همهٔ ${faNum(MISTAKES.length)} اشتباه رایج 🚫` },
      chips: ["🪄 تصحیح نوشته", "🧠 مرجع گرامر", "🔬 کالبدشکافی جمله"],
      ctx: null,
    };
  }
  const r = lintWriting(sentence);
  const card = findGrammarCard(sentence) ?? findGrammarCard(r.issues[0]?.note ?? "");
  const causes = r.issues.slice(0, 3).map((it, i) => `${faNum(i + 1)}) ${it.wrong ? `«${it.wrong}»` : "ساختار جمله"} → ${it.right ? `«${it.right}»` : "بهبود"}\n   💡 ${it.note}`);

  const lines = [
    `🔍 چرای اشتباه در «${sentence}»:`,
    causes.length ? causes.join("\n") : "هیچ غلط واضحی در این جمله پیدا نکردم؛ اگر ساختار خاصی مدنظرت بود، آن را مشخص‌تر بپرس.",
  ];
  if (card) {
    lines.push(`\n📘 قاعدهٔ مربوط: ${card.titleFa} (${card.level})\nفرمول: ${card.formula}\nمثال: ${card.examples[0]?.en ?? ""}`);
  }
  lines.push(`\n✅ نسخهٔ درست: ${r.corrected}`);
  lines.push(`\n🧪 حالا ۵ سؤال دربارهٔ همین نکته تمرین کن تا دفعهٔ بعد خودت متوجه شوی.`);

  return {
    text: lines.join("\n"),
    speakEn: r.corrected,
    link: { href: "/writing-check", label: "تصحیح‌گر هوشمند نوشته 🪄" },
    chips: ["🪄 تصحیح نوشته", "🧠 مرجع گرامر", "🕳️ تمرین جای خالی"],
    ctx: null,
  };
}

/* ---------------- ۳) برنامهٔ هفتگی شخصی ---------------- */

const WEEK_TRIGGER = /(?:برنامه\s*(?:ی|ٔ)?\s*(?:هفتگی|۷\s*روزه|هفت\s*روز)|برنامه\s*ساز|هفته\s*(?:ی|ٔ)?\s*(?:خودم|من)|plan\s*for\s*(?:a|the)\s*week)/i;

function weeklyPlan(raw: string, opts: TutorOpts): TutorReplyFull | null {
  if (!WEEK_TRIGGER.test(raw)) return null;
  const digits = raw.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)));
  const nums = digits.match(/\d+/g)?.map(Number) ?? [];
  const found = nums.find((n) => [10, 20, 30, 45].includes(n)) ?? nums.find((n) => n >= 10 && n <= 60) ?? 20;
  const minutes: PlanMinutes = found <= 10 ? 10 : found <= 20 ? 20 : found <= 30 ? 30 : 45;
  const goal: PlanGoal = /آزمون|ایلتس|آیلتس|ielts|تافل/i.test(raw) ? "exam"
    : /صحبت|مکالمه|اسپیکینگ|روان/i.test(raw) ? "speaking"
      : /کار|شغلی|ایمیل|بیزینس/i.test(raw) ? "work" : "zero";
  const st = readState();
  const plan = buildWeeklyPlan({
    goal, minutes, level: opts.cefr || st.cefr, knownCore: st.known.size, doneLessons: Math.max(st.done, Object.keys(opts.done ?? {}).length),
  });
  const preview = plan.days.slice(0, 3).map((d) =>
    `• ${d.titleFa} (${faNum(d.tasks.reduce((n, t) => n + t.minutes, 0))} د): ${d.tasks.map((t) => `${t.icon} ${t.title}`).join(" + ")}`,
  ).join("\n");
  return {
    text: `🧭 برنامهٔ هفتگی مخصوص تو:\n🎯 ${GOAL_LABEL[goal]} • ⏱️ ${MINUTES_LABEL[minutes]} • سطح ${plan.level}\n📊 بر اساس ${faNum(st.known.size)} واژهٔ بلد و ${faNum(st.done)} درس خوانده تنظیم شد.\n\n${preview}\n… و چهار روز دیگر (جمعه فقط مرور و جمع‌بندی است).\n💾 در صفحهٔ برنامه‌ساز می‌توانی هر تکلیف را تیک بزنی و پیشرفتت ذخیره شود.`,
    link: { href: "/study-planner", label: "باز کردن برنامهٔ ۷ روزه 🧭" },
    chips: ["🗓️ مأموریت روزانه", "📅 مرور امروز", "📊 گزارش پیشرفتم"],
    ctx: null,
  };
}

/* ---------------- ۴) ارتقای جمله ---------------- */

const UPGRADE_TRIGGER = /(?:طبیعی.?تر|روان.?تر|حرفه.?ای.?تر|رسمی.?تر|بهتر\s*بنویس|بهبود\s*دادن\s*(?:این\s*)?جمله|improve\s*(?:this|my)\s*(?:sentence|writing)|make\s*(?:this|it)\s*more\s*(?:natural|formal|professional))/i;

function upgradeSentence(raw: string): TutorReplyFull | null {
  if (!UPGRADE_TRIGGER.test(raw)) return null;
  const sentence = extractEnglish(raw);
  if (sentence.split(/\s+/).filter(Boolean).length < 3) {
    return {
      text: "✍️ جملهٔ انگلیسی را بعد از عبارت «طبیعی‌تر کن» بفرست؛ مثلاً:\n«این جمله را حرفه‌ای‌تر کن: I want to talk to you about the problem.»\nمن هم غلط‌ها را می‌گیرم و هم پیشنهادِ لحنِ رسمی‌تر می‌دهم.",
      link: { href: "/writing-templates", label: "الگوهای نوشتاری رسمی ✉️" },
      chips: ["🪄 تصحیح نوشته", "✉️ الگوهای نوشتاری", "🧱 هم‌نشینی‌ها"],
      ctx: null,
    };
  }
  const r = lintWriting(sentence);
  const formal = /رسمی|حرفه|professional|formal/i.test(raw);
  const low = sentence.toLowerCase();
  const swaps: string[] = [];
  if (formal) {
    if (/\bi want\b/i.test(low)) swaps.push("I want → I would like / I am writing to");
    if (/\bcan you\b/i.test(low)) swaps.push("Can you → Could you please");
    if (/\bthanks\b/i.test(low)) swaps.push("Thanks → Thank you / Kind regards");
    if (/\bget\b/i.test(low)) swaps.push("get → receive / obtain (در نوشتار رسمی)");
    if (/\bi think\b/i.test(low)) swaps.push("I think → In my view / It seems to me");
  }
  if (/\bvery (good|important|big|bad)\b/i.test(low)) swaps.push("very + صفت عمومی → صفت دقیق‌تر: excellent / essential / significant / severe");
  if (/\b(but|because|so)\b/i.test(low) && sentence.split(/\s+/).length > 12) swaps.push("برای پیوند بهتر در متن بلند: however / therefore / as a result");

  const lines = [
    `✍️ نسخهٔ پاک‌سازی‌شده (${faNum(r.score)} از ۱۰۰):`,
    r.corrected,
    r.issues.length ? `\n🔧 نکته‌های تصحیح‌شده:\n${r.issues.slice(0, 3).map((it, i) => `${faNum(i + 1)}) ${it.wrong ? `❌ ${it.wrong} → ✅ ${it.right}` : `⚠️ ${it.wrong}`} — ${it.note}`).join("\n")}` : "\n✅ غلط گرامری واضحی نداشت.",
  ];
  if (swaps.length) lines.push(`\n💎 پیشنهادِ لحن${formal ? "ٔ رسمی" : ""}:\n${swaps.map((x) => `• ${x}`).join("\n")}`);
  lines.push(`\n💡 نکته: همیشه برای تنوع، هم‌نشینی مناسب و کلمات دقیق‌تر را از صفحهٔ هم‌نشینی‌ها انتخاب کن.`);

  return {
    text: lines.join("\n"),
    speakEn: r.corrected,
    link: { href: "/collocations", label: "هم‌نشینی‌های طبیعی 🧱" },
    chips: ["🪄 تصحیح نوشته", "✉️ الگوهای نوشتاری", "📖 متن‌های خواندنی"],
    ctx: null,
  };
}

/* ---------------- ۵) واژهٔ پیشرفتهٔ تازه ---------------- */

const ADV_WORD_TRIGGER = /(?:واژه|کلمه)\s*(?:ی|ٔ)?\s*(?:پیشرفته|سطح\s*بالا|آکادمیک|حرفه.?ای|جدید|سخت|C1|C2)|یک\s*واژه\s*(?:ی|ٔ)?\s*(?:جدید|سخت|پیشرفته)|advanced\s*word|teach\s*me\s*a\s*(?:new|advanced)\s*word/i;

function advancedWord(raw: string): TutorReplyFull | null {
  if (!ADV_WORD_TRIGGER.test(raw)) return null;
  const pool = CORE_WORDS.filter((w) => w.band === 4);
  if (!pool.length) return null;
  const day = Math.floor(Date.now() / 86400000);
  const w = pool[(day * 7 + raw.length) % pool.length];
  return {
    text: `🎓 واژهٔ پیشرفتهٔ امروز (باند ۴ • C1/C2):\n${w.en}  ${w.ph}\nمعنی: ${w.fa}\nمثال: ${w.exEn}\n\n💡 این کلمه را در یک جمله دربارهٔ زندگی خودت به کار ببر و در تصحیح‌گر بنویس تا قفل شود.`,
    speakEn: w.exEn,
    link: { href: "/core-words", label: "باند ۴: ۱۰۰ واژهٔ قدرت 💎" },
    chips: ["🪄 تصحیح نوشته", "🎓 واژگان آکادمیک", "🕳️ تمرین جای خالی"],
    ctx: null,
  };
}

export function tutorMastery(raw: string, opts: TutorOpts = {}): TutorReplyFull | null {
  return progressReport(raw, opts)
    ?? explainMistake(raw)
    ?? weeklyPlan(raw, opts)
    ?? upgradeSentence(raw)
    ?? advancedWord(raw);
}
