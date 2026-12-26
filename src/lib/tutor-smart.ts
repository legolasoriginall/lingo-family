import { lookupWord, recommendLesson, type TutorOpts, type TutorReplyFull, type TutorReply } from "./tutor";
import { ALL_TIPS, randomTipAll } from "./study-tips-all";
import { GRAMMAR_CARDS, findGrammarCard } from "./grammar-plus";
import { JOURNEY_STAGES, THIRTY_DAYS } from "./journey";
import { SEED_BOOKS } from "./family-data";
import { ALL_PACK_WORDS } from "./word-packs";
import { SITUATIONS } from "./situations";
import { ESSENTIAL_PHRASES, PHRASE_CATS } from "./essential-phrases";
import { MORE_PHRASES, MORE_PHRASE_CATS } from "./essential-phrases-more";
import { IDIOMS } from "./idioms";
import { WRITING_PROMPTS } from "./writing";

const withCtx = (r: TutorReply, ctx: TutorOpts["ctx"]): TutorReplyFull => ({ ...r, ctx: ctx ?? null });

function totalWords(): number {
  let n = ALL_PACK_WORDS.length;
  SEED_BOOKS.forEach((b) => b.units.forEach((u) => { n += u.vocab.length; }));
  return n;
}

function totalLessons(): number {
  let n = 0;
  SEED_BOOKS.forEach((b) => { n += b.units.length; });
  return n;
}

/** ترجمهٔ کلمه‌به‌کلمهٔ یک جملهٔ انگلیسی با واژه‌نامهٔ داخلی. */
function glossSentence(sentence: string): { lines: string[]; known: number; total: number } {
  const words = sentence.match(/[A-Za-z][A-Za-z'’-]*/g) ?? [];
  const lines: string[] = [];
  let known = 0;
  for (const w of words) {
    const hit = lookupWord(w);
    if (hit) { known += 1; lines.push(`• ${w} = ${hit.fa} ${hit.emoji}`); }
    else lines.push(`• ${w} = ❓ (در واژه‌نامه نبود)`);
  }
  return { lines, known, total: words.length };
}

/**
 * لایهٔ هوشمند معلم: intentهای تازه‌ای که در tutor.ts نیستند.
 * اگر اینجا جوابی پیدا نشود null برمی‌گرداند تا answerQuery اصلی جواب بدهد.
 */
export function smartAnswer(raw: string, opts: TutorOpts = {}): TutorReplyFull | null {
  const q = raw.trim();
  const ctx = opts.ctx ?? null;
  if (!q) return null;

  // ---- راهنمای والدین (قبل از intent عمومی «راهنما» تا سایه نشود) ----
  if (/والدین|والد|پدر و مادر|پدرمادر|برای والد|راهنمای والد/.test(q)) {
    return withCtx({
      text: `👪 راهنمای والدین برای همراهی کودک:
۱) ⏰ روزی ۱۵ دقیقهٔ ثابت (مثلاً بعد از صبحانه)
۲) 🎮 بازی را جدی بگیرید؛ استرس را کم می‌کند
۳) 🗣️ هفته‌ای یک بار آزمون شفاهی بگیرید
۴) 🏆 برای هر پیشرفت کوچک جشن بگیرید، مقایسه نکنید
۵) 📱 موقع درس گوشی را در اتاق دیگر بگذارید
۶) 💬 انگلیسی را در خانه طبیعی کنید: برچسب، آهنگ، کارتون
۷) 🎯 هدف کوچک هفتگی: ۱۰ کلمه یا ۲ درس
💧 روزی ۱۵ دقیقه برای یک سال = ۹۰ ساعت انگلیسی!`,
      link: { href: "/parents", label: "راهنمای کامل والدین 👪" },
      chips: ["👶 نکته‌های کودکان", "🧭 مسیر صفر تا صد", "📅 برنامه امروز"],
    }, ctx);
  }

  // ---- کتابچهٔ جمله‌های کاربردی (با آمار به‌روز) ----
  if (/جمله.?های کاربردی|عبارت.?های پرکاربرد|کتابچهٔ? جمله|مکالمهٔ? روزمره/.test(q)) {
    return withCtx({
      text: `🗣️ کتابچهٔ جمله‌های کاربردی: ${ESSENTIAL_PHRASES.length + MORE_PHRASES.length} جملهٔ ضروری در ${PHRASE_CATS.length + MORE_PHRASE_CATS.length} دسته — سلام، مدرسه، خانه، غذا، بازی، کمک، طبیعت، سفر، سلامت، کار و احساسات. همه با تلفظ و حالت آهسته!`,
      link: { href: "/phrases", label: "باز کردن کتابچه 🗣️" },
      chips: ["📅 برنامه امروز", "از من آزمون بگیر 📝", "🧭 مسیر صفر تا صد"],
    }, ctx);
  }

  // ---- راهنمای کامل معلم + راهنمای اپ (با آمار پویا) ----
  if (/چه کاری می.?تونی|چه کارهایی|چه بلدی|^help$|راهنما|راهنمای معلم|راهنمای استفاده|راهنمای اپ|چطور از اپ|چگونه از اپ|چه چیزهایی یاد می.?دی/.test(q) && !/والدین|والد|کودک|بچه|فرزند/.test(q)) {
    const sitLines = SITUATIONS.reduce((n, s) => n + s.lines.length, 0);
    let qCount = 0;
    SEED_BOOKS.forEach((b) => b.units.forEach((u) => { qCount += u.questions.length; }));
    return withCtx({
      text: `🦉 من «استاد هوهو» هستم؛ معلم هوشمند تو! این کارها را می‌توانم بکنم:

📖 معنی، تلفظ و مثال هر واژه (${totalWords()} واژه)
📚 ${totalLessons()} درس و داستان • ${qCount} تست
🧠 گرامر: ۹۰ درس کتاب + ${GRAMMAR_CARDS.length} برگهٔ تکمیلی (a/an، much/many، نقل قول، موصولی…)
🗣️ ${ESSENTIAL_PHRASES.length + MORE_PHRASES.length} جملهٔ کاربردی • ${sitLines} جملهٔ موقعیتی در ${SITUATIONS.length} موقعیت
🧩 ${IDIOMS.length} اصطلاح • ✍️ ${WRITING_PROMPTS.length} موضوع نوشتن • 💡 ${ALL_TIPS.length} نکتهٔ یکتای یادگیری
🧭 مسیر صفر تا صد A1 تا C2 + چالش ۳۰ روزه

📱 راهنمای سریع اپ: «از صفر شروع کن» → beginner • «مسیر صفر تا صد» → journey • «برنامه امروز» → برنامهٔ روز • «از من آزمون بگیر» → آزمون • «تدریس قدم‌به‌قدم» → درس تعاملی

فقط بپرس! مثلاً: «مسیر صفر تا صد»، «برنامه ۳۰ روزه»، «فرق a و an»، «نقل قول چیه؟»`,
      link: { href: "/journey", label: "مسیر کامل صفر تا صد 🧭" },
      chips: ["🧭 مسیر صفر تا صد", "📅 چالش ۳۰ روزه", "💡 یه نکته بگو", "📖 تدریس قدم‌به‌قدم"],
    }, ctx);
  }

  // ---- نکتهٔ یکتای روز (نکتهٔ تلفظ را به tutor.ts واگذار می‌کنیم) ----
  if (/نکته/.test(q) && !/تلفظ|امروز.*تلفظ|تلفظ امروز/.test(q) && !/نکته.*آزمون|نکته.*گرامر/.test(q)) {
    const t = randomTipAll();
    return withCtx({
      text: `${t.e} ${t.t}\n${t.d}\n\n📂 دسته: ${t.cat} • ${ALL_TIPS.length} نکتهٔ یکتا در ۱۵ دسته`,
      link: { href: "/tips", label: `همهٔ ${ALL_TIPS.length} نکته 💡` },
      chips: ["یه نکته دیگه 💡", "🧭 مسیر صفر تا صد", "یه کلمه یادم بده 🎲"],
    }, ctx);
  }

  // ---- مسیر صفر تا صد / CEFR ----
  if (/صفر تا صد|A1|A2|B1|B2|C1|C2|CEFR|چند ساعت|چقدر وقت|چند سال طول|چند ماه طول|مسیر کامل|نقشهٔ کامل|مرحله‌های یادگیری/.test(q)) {
    const rows = JOURNEY_STAGES.map((s) => `${s.emoji} ${s.cefr} (${s.titleFa}): ${s.hours} • ${s.words}`).join("\n");
    return withCtx({
      text: `🧭 مسیر کامل صفر تا صد انگلیسی — ۶ ایستگاه:
${rows}

هر ایستگاه شامل هدف‌ها، گرامر کلیدی، جمله‌های نمونه و برنامهٔ روزانه است؛ پیشرفتت هم خودکار از درس‌ها حساب می‌شود.
📅 برنامهٔ ۳۰ روزهٔ شروع هم در همان صفحه هست!`,
      link: { href: "/journey", label: "دیدن مسیر کامل A1 تا C2 🧭" },
      chips: ["📅 چالش ۳۰ روزه", "📅 برنامه امروز", "🎯 تعیین سطح"],
    }, ctx);
  }

  // ---- چالش ۳۰ روزه ----
  if (/۳۰ روز|30 روز|سی روز|چالش ماه|برنامهٔ ماه|برنامه ماه|برنامهٔ ۳۰/.test(q)) {
    const first = THIRTY_DAYS.slice(0, 3).map((d) => `• روز ${d.day}: ${d.title} — ${d.task}`).join("\n");
    return withCtx({
      text: `📅 چالش ۳۰ روزهٔ شروع (روزی ۱۵ دقیقه): چهار هفته، ۳۰ قدم کوچک از الفبا تا اولین مکالمهٔ کامل.
${first}
… و ۲۷ روز دیگر در صفحهٔ مسیر با تیک ذخیره‌شدنی!`,
      link: { href: "/journey", label: "شروع چالش ۳۰ روزه 📅" },
      chips: ["🧭 مسیر صفر تا صد", "📅 برنامه امروز", "یه کلمه یادم بده 🎲"],
    }, ctx);
  }

  // ---- برگه‌های گرامری تکمیلی ----
  const card = findGrammarCard(q);
  if (card) {
    const ex = card.examples.map((e) => `• ${e.en}\n  ${e.fa}`).join("\n");
    return withCtx({
      text: `🧠 ${card.titleFa} (${card.titleEn}) — سطح ${card.level}
فرمول: ${card.formula}
${card.explain}

مثال‌ها:
${ex}

⚠️ اشتباه رایج: ${card.mistake}`,
      speakEn: card.examples[0]?.en,
      link: { href: "/grammar", label: "همهٔ گرامرها 🧠" },
      chips: ["از من آزمون بگیر 📝", "🧠 فهرست گرامر", "📖 تدریس قدم‌به‌قدم"],
    }, ctx);
  }

  // ---- آزمون‌های بین‌المللی ----
  if (/آیلتس|ایلتس|ielts|تافل|toefl|آزمون بین‌المللی|آزمون زبان|آزمون رسمی/.test(q)) {
    return withCtx({
      text: `🎓 برای آیلتس و تافل سه چیز از همه مهم‌تر است:
۱) 🎯 اول تعیین سطح بده و نمرهٔ هدف را مشخص کن
۲) 📅 برنامهٔ ۸ هفته‌ای: ۴ هفتهٔ یادگیری، ۲ هفتهٔ تمرین، ۲ هفتهٔ آزمون آزمایشی
۳) 🔁 هر دو هفته یک آزمون کامل با تایمر + مرور غلط‌ها

آیلتس چهار مهارت دارد (Listening، Reading، Writing، Speaking)؛ برای هر مهارت روزی ۲۰ دقیقه تمرین جدا بگذار.`,
      link: { href: "/journey", label: "دیدن مسیر A1 تا C2 🧭" },
      chips: ["🎯 تعیین سطح", "💡 نکتهٔ آزمون", "📖 تدریس قدم‌به‌قدم"],
    }, ctx);
  }

  // ---- انگلیسی کاری ----
  if (/ایمیل|مصاحبه شغلی|رزومه|انگلیسی کاری|جلسهٔ کاری|جلسه کاری|بیزینس|business|کار اداری|مکاتبه/.test(q)) {
    return withCtx({
      text: `💼 انگلیسی کاری در سه قدم:
📧 ایمیل: موضوع مشخص + یک پاراگراف کوتاه + Best regards
🎤 مصاحبه: Tell me about yourself / Why this job? / Your strengths را از قبل تمرین کن
🤝 جلسه: Let's start. / What do you think? / I agree. / Could you clarify that?

عبارت‌های مؤدبانه مثل Could you please…? و Would it be possible to…? درخواستت را حرفه‌ای می‌کنند.`,
      link: { href: "/situations", label: "جمله‌های موقعیتی 🗣️" },
      chips: ["🗣️ جمله‌های کاربردی", "💡 نکتهٔ کاری", "از من آزمون بگیر 📝"],
    }, ctx);
  }

  // ---- لهجه آمریکایی / بریتانیایی ----
  if (/لهجه|آمریکایی|بریتانیایی|american|british/.test(q)) {
    return withCtx({
      text: `🌍 لهجهٔ آمریکایی یا بریتانیایی؟ هر دو درست‌اند و مهم این است که یکی را انتخاب کنی و ثابت بمانی.
• 🇺🇸 آمریکایی: r در پایان کلمه تلفظ می‌شود (water → واتر)
• 🇬🇧 بریتانیایی: r پایانی تلفظ نمی‌شود (water → واتا)
• چند واژه فرق دارد: color/colour، subway/underground، apartment/flat
در آزمون‌هایی مثل آیلتس هر دو پذیرفته می‌شوند؛ فقط یکدست حرف بزن.`,
      link: { href: "/pronunciation", label: "تمرین تلفظ 🔊" },
      chips: ["🔤 تلفظ کامل", "🎵 یه شعر بخون", "💡 یه نکته بگو"],
    }, ctx);
  }

  // ---- تعیین سطح ----
  if (/تعیین سطح|آزمون سطح|سطح‌بندی|سطح بندی/.test(q)) {
    return withCtx({
      text: `🎯 تعیین سطح فقط ۳ دقیقه است: ۱۵ سوال تطبیقی می‌دهی و سطح CEFR (از A1 تا B1+) و کتاب مناسب خودت را می‌بینی. بعد از آن مسیر صفر تا صد دقیقاً از ایستگاه خودت شروع می‌شود.`,
      link: { href: "/placement", label: "شروع تعیین سطح 🎯" },
      chips: ["🧭 مسیر صفر تا صد", "📅 برنامه امروز", "از من آزمون بگیر 📝"],
    }, ctx);
  }

  // ---- کدام کتاب را بخوانم ----
  if (/چه کتابی|کدوم کتاب|کتاب چی بخونم|از کدوم کتاب|کتاب مناسب/.test(q)) {
    const pick = recommendLesson(opts.done ?? {}, opts.cefr);
    return withCtx({
      text: `📚 برای تو کتاب «${pick.bookFa}» و درس «${pick.titleFa}» را پیشنهاد می‌کنم${pick.review ? " (همهٔ درس‌ها را تمام کرده‌ای؛ این برای مرور است 💪)" : ""}.
اگر تازه شروع کرده‌ای، اول تعیین سطح بده تا کتاب دقیق را انتخاب کنی.`,
      link: { href: `/learn/${pick.level * 100 + pick.pos}`, label: `شروع «${pick.titleFa}» 🚀` },
      chips: ["🎯 تعیین سطح", "🧭 مسیر صفر تا صد", "📅 برنامه امروز"],
    }, ctx);
  }

  // ---- ترجمهٔ کلمه‌به‌کلمهٔ جمله ----
  if (/معنی|ترجمه|یعنی/.test(q)) {
    const latinPart = q.replace(/[\u0600-\u06FF]/g, " ").trim();
    const words = latinPart.match(/[A-Za-z][A-Za-z'’-]*/g) ?? [];
    if (words.length >= 2) {
      const g = glossSentence(latinPart);
      if (g.known > 0) {
        return withCtx({
          text: `🌐 ترجمهٔ کلمه‌به‌کلمهٔ «${latinPart}»:
${g.lines.join("\n")}

${g.known === g.total ? "همهٔ کلمه‌ها را می‌شناسم! حالا جمله را بلند بگو و معنی‌اش را کنار هم بساز. 🧩" : `از ${g.total} کلمه، ${g.known} کلمه را در واژه‌نامه دارم؛ کلمه‌های ❓ را در دیکشنری جست‌وجو کن.`}`,
          speakEn: latinPart,
          link: { href: "/dictionary", label: "دیکشنری تصویری 📖" },
          chips: ["🗣️ جمله‌های کاربردی", "از من آزمون بگیر 📝", "یه کلمه یادم بده 🎲"],
        }, ctx);
      }
    }
  }

  // ---- سوال پرسیدن (نسخهٔ اصلاح‌شده با «کجا») ----
  if (/سوال پرسیدن|چطور سوال|سوال بپرسم|کلمات پرسشی/.test(q)) {
    return withCtx({
      text: `❓ سوال پرسیدن مهم‌ترین مهارت مکالمه است:
• Who is he? (او کیست؟)
• What is this? (این چیست؟)
• Where do you live? (کجا زندگی می‌کنی؟)
• When do you wake up? (کی بیدار می‌شوی؟)
• Why are you sad? (چرا ناراحتی؟)
• How are you? (چطوری؟)

الگو: کلمهٔ پرسشی + فعل کمکی + فاعل + فعل اصلی؟`,
      link: { href: "/wh-questions", label: "کلمات پرسشی ❓" },
      chips: ["🗣️ جمله‌های کاربردی", "💬 مکالمه کوتاه", "از من آزمون بگیر 📝"],
    }, ctx);
  }

  return null;
}
