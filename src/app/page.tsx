import Link from "next/link";
import { SEED_BOOKS } from "@/lib/family-data";
import type { DueWordEntry } from "@/components/due-cards";
import { InstallPwa } from "@/components/pwa";
import { AdaptiveNext } from "@/components/adaptive-next";
import { ResponsiveImg } from "@/components/responsive-img";
import { tipOfDay } from "@/lib/study-tips";
import { idiomOfDay } from "@/lib/idioms";
import { ALL_PACK_WORDS, WORD_PACKS } from "@/lib/word-packs";
import { SITUATIONS, situationOfDay } from "@/lib/situations";
import { WRITING_PROMPTS } from "@/lib/writing";
import { STATS, faNum } from "@/lib/stats";
import { DueCards } from "@/components/due-cards";
import { DailyReminder } from "@/components/reminders";
import { NextStep } from "@/components/next-step";

const BOOK_WORDS: DueWordEntry[] = SEED_BOOKS.flatMap((b) =>
  b.units.flatMap((u) => u.vocab.map((v): DueWordEntry => [`${b.slug}:${v.en}`, v.en, v.fa])),
);

function TipOfDay() {
  const t = tipOfDay();
  return (
    <Link href="/tips" className="rounded-[2rem] bg-white border shadow p-6 flex gap-4 items-center card-hover">
      <span className="text-5xl">{t.e}</span>
      <span><span className="block text-[11px] font-black text-indigo-600">💡 نکته امروز • {t.cat}</span><span className="block font-black">{t.t}</span><span className="block text-slate-500 text-[12px] mt-0.5 leading-5">{t.d.slice(0, 90)}...</span></span>
    </Link>
  );
}

function IdiomOfDay() {
  const x = idiomOfDay();
  return (
    <Link href="/idioms" className="rounded-[2rem] bg-white border shadow p-6 flex gap-4 items-center card-hover">
      <span className="text-5xl">{x.emoji}</span>
      <span>
        <span className="block text-[11px] font-black text-fuchsia-600">🧩 اصطلاح امروز • {x.level}</span>
        <span className="block font-en font-black" dir="ltr" style={{ textAlign: "left" }}>{x.en}</span>
        <span className="block font-black text-sm">{x.fa}</span>
        <span className="block text-slate-500 text-[12px] mt-0.5 leading-5">{x.exFa.slice(0, 60)}...</span>
      </span>
    </Link>
  );
}

function SituationOfDay() {
  const x = situationOfDay();
  return (
    <Link href={`/situations#${x.id}`} className="rounded-[2rem] bg-white border shadow p-6 flex gap-4 items-center card-hover">
      <span className="text-5xl">{x.emoji}</span>
      <span>
        <span className="block text-[11px] font-black text-teal-600">🗣️ موقعیت امروز • {x.level}</span>
        <span className="block font-black">{x.titleFa}</span>
        <span className="block font-en text-[12px] text-slate-600" dir="ltr" style={{ textAlign: "left" }}>{x.lines[0].en}</span>
        <span className="block text-slate-500 text-[12px] mt-0.5">{x.lines[0].fa}</span>
      </span>
    </Link>
  );
}

const FEATURES = [
  { e: "📖", t: "متن کامل کتاب‌ها با تصویر", d: `${faNum(STATS.lessons)} درس از ${faNum(STATS.books)} کتاب Family and Friends با داستان مصور انگلیسی + ترجمه فارسی خط‌به‌خط.` },
  { e: "🔊", t: "تلفظ دو لهجه در کل سایت", d: "هر جا صدا پخش شود، 🇺🇸 آمریکایی و 🇬🇧 بریتانیایی جداگانه قابل پخش است — با لهجه پیش‌فرض دلخواهت." },
  { e: "🃏", t: "فلش‌کارت با تکرار هوشمند", d: "سیستم لایتنر ۵ مرحله‌ای؛ کلمات سخت خودکار بیشتر تکرار می‌شوند." },
  { e: "🎮", t: "۶ بخش بازی (با چالش روزانه)", d: "چالش روزانه ۵ سوالی + به‌هم‌ریختگی، حافظه، املا و مسابقه سرعتی با امتیاز." },
  { e: "🎯", t: "تعیین سطح رایگان", d: "آزمون ۱۵ سوالی تطبیقی؛ سطح دقیق CEFR و کتاب مناسب را پیشنهاد می‌دهد." },
  { e: "📊", t: "داشبورد پیشرفت", d: "نمودار مطالعه، استریک روزانه، XP و درصد تسلط هر کتاب." },
  { e: "🎤", t: "تمرین مکالمه", d: "ضبط صدا + تشخیص گفتار؛ تلفظت را با جمله اصلی مقایسه کن." },
  { e: "📝", t: "آزمون هر درس", d: `${faNum(STATS.questions)} سوال چهارگزینه‌ای واژگان، گرامر و درک مطلب با توضیح فارسی.` },
  { e: "🏆", t: "گیمیفیکیشن کامل", d: "امتیاز XP، مدال‌ها، جدول رتبه و چالش روزانه برای انگیزه کودک." },
  { e: "🌙", t: "حالت شب + برنامه ۱۵ دقیقه‌ای", d: "تم تیره ذخیره‌شونده، جست‌وجوی سراسری با کلید /، نمره تلفظ و کارنامه چاپی والدین." },
  { e: "🧩", t: `${faNum(STATS.idioms)} اصطلاح + ${faNum(STATS.phrasalVerbs)} فعل عبارتی`, d: "معنی فارسی، ترجمه کلمه‌به‌کلمه، مثال صوتی و فیلتر سطح — از پایه تا پیشرفته." },
  { e: "🕰️", t: `${faNum(STATS.tenses)} زمان انگلیسی`, d: "فرمول مثبت/منفی/سؤال، کاربرد، مثال با تلفظ و اشتباه رایج هر ۱۲ زمان." },
  { e: "🔀", t: `${faNum(STATS.confusingPairs)} جفت کلمهٔ گیج‌کننده`, d: "affect/effect، hear/listen، do/make و… با مثال و نکتهٔ حفظی." },
  { e: "🚫", t: `${faNum(STATS.mistakes)} اشتباه رایج`, d: "از «I am agree» تا حرف اضافه‌ها و املا؛ غلط را ببین، درست را یاد بگیر." },
  { e: "🧱", t: `${faNum(STATS.collocations)} هم‌نشینی پرکاربرد`, d: "make a mistake، take a photo، pay attention… با معنی، مثال و نکتهٔ حفظی؛ دیگر ترکیب‌های غلط نساز." },
  { e: "📍", t: `${faNum(STATS.prepositions)} حرف اضافه و ترکیب درست`, d: "in/on/at، since/for، depend on، good at… با مثال، غلط رایج و حالت تمرین." },
  { e: "🔗", t: `${faNum(STATS.linkingWords)} کلمهٔ ربط`, d: "however، although، because of، therefore… جمله‌های کوتاه را درست به هم وصل کن." },
  { e: "🧩", t: `${faNum(STATS.verbPatterns)} الگوی فعل`, d: "enjoy doing یا want to do؟ stop doing / stop to do؛ با مثال و نکتهٔ معنی." },
  { e: "🏗️", t: `${faNum(STATS.sentenceBuilders)} الگوی جمله از A1 تا C1`, d: "ترتیب کلمات، جمله‌های شرطی، مجهول، موصولی و وارونگی با فرمول، مثال و غلط رایج؛ هر فکر را درست بساز." },
  { e: "🧬", t: `${faNum(STATS.wordForms)} پیشوند، پسوند و ریشه`, d: "un-، -ness، port، spect… با واژهٔ مشتق‌شده و مثال تا واژه‌های ناآشنا را خودت حدس بزنی." },
  { e: "🔤", t: `${faNum(STATS.spelling)} قاعده و واژهٔ املا`, d: "قواعد جمع و -ed/-ing، حروف بی‌صدا، هم‌آواها، املای پرخطا و تفاوت بریتانیایی/آمریکایی با شکل غلط رایج." },
  { e: "🎧", t: `${faNum(STATS.minimalPairs)} جفت صدای مشابه`, d: "p/b، v/w، th/s، r/l، æ/e… مخصوص فارسی‌زبانان؛ جای زبان، دامِ زبان مادری و واژه‌های جفت با دکمهٔ شنیدن." },
  { e: "✉️", t: `${faNum(STATS.writingTemplates)} قالب نوشتاری آماده`, d: "ایمیل رسمی و دوستانه، نامهٔ شکایت، رزومه، پاراگراف، انشای آیلتس و خلاصه — با مراحل، عبارت کلیدی و چک‌لیست." },
  { e: "📖", t: `${faNum(STATS.readingPassages)} متن خواندنی A1 تا C1`, d: `متن‌های کوتاه با ترجمه، واژه‌های کلیدی و ${faNum(STATS.readingQuestions)} پرسش درک مطلب؛ ورودی واقعی برای هر سطح.` },
  { e: "🦉", t: "معلم هوشمند آفلاین", d: "معنی واژه، فعل عبارتی، ۱۲ زمان، هم‌نشینی، املا، حداقل جفت، الگوهای نوشتاری، خواندن درجه‌بندی‌شده، پروفایل تشخیصی ۱۰ مهارت، آزمون تطبیقی، تصحیح تشخیصی جمله، ۱۲ نقش‌آفرینی، پلن شخصی، حافظهٔ موضوعی و آزمون — همه در یک چت." },
  { e: "🇺🇸🇬🇧", t: `${faNum(STATS.usUk)} تفاوت آمریکایی و بریتانیایی`, d: "واژه، املا، گرامر، تلفظ و فرهنگ با جملهٔ نمونه و شنیدن دو لهجه." },
  { e: "🎙️", t: `${faNum(STATS.connectedSpeech)} قاعدهٔ گفتار پیوسته`, d: "وصل، حذف، همگونی، شکل ضعیف، تکیه و آهنگ با IPA و توضیح US/UK." },
  { e: "🎓", t: `${faNum(STATS.academicWords)} واژهٔ آکادمیک و حرفه‌ای`, d: "در ۸ زمینه با تعریف انگلیسی، مثال، هم‌نشینی و خانوادهٔ واژه." },
  { e: "✅", t: `${faNum(STATS.missions)} مأموریت «من می‌توانم» A1–C2`, d: "۱۰ مأموریت برای هر سطح در ۵ مهارت، با چک‌لیست، جملهٔ نمونه و XP." },
  { e: "🧭", t: "مسیر صفر تا صد A1 تا C2", d: "شش ایستگاه با ساعت مطالعه، گرامر، جملهٔ نمونه و چالش ۳۰ روزه." },
  { e: "📝", t: "آزمون جامع هوشمند", d: `آزمون ترکیبی از همه ${faNum(STATS.lessons)} درس با انتخاب کتاب و تعداد سوال، ذخیره رکورد و XP.` },
  { e: "🗂️", t: `${ALL_PACK_WORDS.length} واژهٔ موضوعی تازه`, d: `واژه‌نامهٔ موضوعی در ${WORD_PACKS.length} بسته: حیوانات، آشپزخانه، سفر، فضا و… با تلفظ و مثال.` },
  { e: "🗣️", t: "جمله‌های موقعیتی", d: `${SITUATIONS.length} موقعیت واقعی (رستوران، فرودگاه، دکتر، خرید…) با جمله‌های انگلیسی + فارسی و پخش صدا.` },
  { e: "✍️", t: "تمرین نوشتن با تصحیح فوری", d: `${WRITING_PROMPTS.length} موضوع از پایه تا پیشرفته؛ اشتباه‌هایت را همان لحظه می‌بینی و امتیاز می‌گیری.` },
  { e: "🎧", t: "تمرین شنیداری", d: "جمله را می‌شنوی و واژهٔ درست را انتخاب می‌کنی؛ سه سطح و سه سرعت پخش." },
  { e: "🗓️", t: "مأموریت روزانهٔ هوشمند", d: "واژه، جملهٔ کاربردی، اصطلاح، نکته و چالش ۵ سوالی هر روز — با تیک پیشرفت و جایزهٔ ۳۰ XP برای تکمیل همه." },
  { e: "🎧", t: "دیکتهٔ شنیداری با تصحیح کلمه‌به‌کلمه", d: `${faNum(STATS.dictationSentences)} جمله از کتاب‌ها و واژه‌نامه؛ دو لهجه، سه سرعت و نمایش دقیق کلمه‌های درست، اشتباه و جاافتاده.` },
  { e: "🔁", t: "ترجمهٔ فارسی ← انگلیسی", d: `${faNum(STATS.translateSentences)} جمله با تصحیح فوری، راهنمای حرف اول و بازخورد کلمه‌به‌کلمه.` },
  { e: "🖨️", t: "کاربرگ چاپی A4", d: `از هر درس یا بستهٔ واژه‌نامه: رونویسی، وصل‌کردن، جای خالی و دیکته + پاسخ‌نامه در صفحهٔ جدا.` },
  { e: "💎", t: `${faNum(STATS.coreWords)} واژهٔ طلایی از صفر`, d: "شش باند واژه از «من/تو/has» تا واژه‌های قدرت C1/C2، روانیِ مکالمه و واژه‌های خانه و خرید؛ با تلفظ، معنی، مثال و برنامهٔ ۷۰ روزه." },
  { e: "🎤", t: "تمرین صحبت با تشخیص گفتار", d: `${faNum(STATS.speakingSentences)} جمله را بلند بگو؛ میکروفون حرفت را می‌شنود و کلمه‌به‌کلمه با اصل مقایسه می‌کند.` },
  { e: "🎧", t: "درک مطلب شنیداری", d: `${faNum(STATS.readingPassages)} متن از A1 تا C2 فقط با صدا؛ گوش بده، سپس به ${faNum(STATS.readingQuestions)} سؤال پاسخ بده.` },
  { e: "📋", t: "آزمون آزمایشی CEFR", d: `آزمون ۲۰ سوالی واژگان، گرامر و درک مطلب در ${faNum(STATS.examLevels)} سطح A1–C2 با نمره، بازخورد مهارتی و توصیهٔ مطالعه.` },
  { e: "💡", t: `${faNum(STATS.tipCats)} دسته و ${faNum(STATS.tips)} نکتهٔ یادگیری`, d: "از عادت‌های روزانه و تلفظ تا کلاس و خودآموزی، اسناد واقعی، بحث پیشرفته، هوش مصنوعی، سفر، دیجیتال و ریشه‌شناسی — بدون تکرار." },
  { e: "🕳️", t: "تمرین جای خالی (Cloze)", d: `جای خالی در ${faNum(STATS.practiceSentences)} جمله و ${faNum(STATS.readingPassages)} متن خواندنی، با ۴ گزینه، سرنخ و تمرین واژه در بافت.` },
  { e: "🧭", t: "برنامه‌ساز هفتگی شخصی", d: "هدف، وقت روزانه، سطح و پیشرفت واقعی تو را می‌خواند و یک هفتهٔ تیک‌خور با توزیع دقیق دقیقه‌ها می‌سازد." },
  { e: "🔄", t: "آزمایشگاه تبدیل جمله", d: `${faNum(STATS.transformItems)} تمرین در مجهول‌سازی، نقل قول، شرطی و وارونگی، بازنویسی و ترکیب جمله با تصحیح کلمه‌به‌کلمه.` },
  { e: "📓", t: "دفتر اشتباهات شخصی", d: "اشتباه‌های تصحیح‌گر را با یک کلیک ذخیره کن و با مرور فاصله‌دار لایتنر تا تسلط کامل تمرین کن." },
];

const STEPS = [
  { n: "۱", t: "تعیین سطح کن", d: "۳ دقیقه آزمون بده تا بفهمی از کدام کتاب شروع کنی.", link: "/placement", c: "from-amber-400 to-orange-500" },
  { n: "۲", t: "کتابت را انتخاب کن", d: `${faNum(STATS.books)} سطح از استارتر تا ۶؛ هر کتاب ${faNum(STATS.lessons / STATS.books)} درس تصویری.`, link: "/books", c: "from-blue-500 to-indigo-600" },
  { n: "۳", t: "درس بخوان و گوش بده", d: "واژه → داستان مصور → گرامر → تمرین، همه در یک صفحه.", link: "/books", c: "from-emerald-500 to-teal-600" },
  { n: "۴", t: "بازی و مرور", d: "با فلش‌کارت و بازی تثبیت کن و XP جمع کن.", link: "/games", c: "from-fuchsia-500 to-pink-600" },
];

export default function Home() {
  const totalWords = STATS.bookWords;
  const totalQ = STATS.questions;
  return (
    <div>
      {/* HERO */}
      <section className="hero-mesh relative overflow-hidden">
        <div className="hero-grid-bg absolute inset-0" />
        <div className="orb w-[420px] h-[420px] bg-orange-300/50 -top-24 -left-24 anim-drift" />
        <div className="orb w-[380px] h-[380px] bg-indigo-400/40 top-10 right-[-100px] anim-drift" style={{ animationDelay: "2s" }} />
        <div className="orb w-[300px] h-[300px] bg-fuchsia-300/40 bottom-[-120px] left-1/3 anim-drift" style={{ animationDelay: "4s" }} />
        <div className="max-w-7xl mx-auto px-4 pt-12 pb-10 grid lg:grid-cols-2 gap-10 items-center relative">
          <div>
            <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-1.5 text-xs font-black text-indigo-700 shadow border border-indigo-100">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> ✨ کامل‌ترین مرجع Family and Friends به فارسی
            </div>
            <h1 className="mt-5 text-4xl md:text-6xl font-black leading-[1.25]">
              انگلیسی را مثل
              <span className="text-shine"> بازی و قصه </span>
              یاد بگیر 🦊
            </h1>
            <p className="mt-5 text-slate-600 leading-8 text-[15px] md:text-lg">
              از <b>الفبا تا مکالمه</b> با {faNum(STATS.books)} کتاب Family and Friends: داستان‌های مصور با ترجمه، {faNum(STATS.words)} واژه ({faNum(STATS.bookWords)} واژهٔ کتاب + {faNum(STATS.packWords)} واژهٔ موضوعی) با تلفظ، گرامر ساده فارسی، {faNum(totalQ)} آزمون، فلش‌کارت هوشمند، تمرین نوشتن و شنیداری — همه در یک وب‌اپ پرسرعت.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/books" className="px-7 py-3.5 rounded-2xl btn-magic text-white font-black text-lg">📚 شروع رایگان</Link>
              <Link href="/placement" className="px-7 py-3.5 rounded-2xl bg-white font-black text-lg border-2 border-indigo-100 hover:border-indigo-400 shadow">🎯 تعیین سطح ۳ دقیقه‌ای</Link>
            </div>
            <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-md">
              {[[faNum(SEED_BOOKS.length), "کتاب کامل", "from-orange-400 to-pink-500"], [faNum(totalWords), "واژهٔ کتاب‌ها", "from-blue-500 to-indigo-600"], [faNum(totalQ), "سوال تعاملی", "from-emerald-400 to-teal-600"], [faNum(STATS.lessons), "داستان مصور", "from-fuchsia-500 to-purple-600"]].map(([n, l, g]) => (
                <div key={l} className="glass-strong rounded-2xl p-3 text-center card-hover">
                  <div className={`text-2xl font-black font-en bg-gradient-to-l ${g} bg-clip-text text-transparent`}>{n}</div>
                  <div className="text-[11px] font-bold text-slate-500">{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-orange-300/40 via-fuchsia-300/40 to-indigo-300/40 blur-3xl rounded-full" />
            <ResponsiveImg src="/images/hero-kids.jpg" alt="کودکان در حال یادگیری انگلیسی" variant="photo" priority sizes="(min-width: 1024px) 600px, 100vw" className="relative rounded-[2rem] shadow-2xl border-8 border-white rotate-1 w-full object-cover aspect-[4/3]" />
            <div className="absolute -bottom-5 -right-2 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 anim-floaty border border-amber-100">
              <span className="text-3xl">🔥</span>
              <div><div className="font-black text-sm">استریک روزانه</div><div className="text-xs text-slate-500">هر روز ۱۵ دقیقه = جایزه!</div></div>
            </div>
            <div className="absolute -top-4 -left-2 bg-white rounded-2xl shadow-xl px-4 py-2 anim-floaty border border-indigo-100" style={{ animationDelay: "1s" }}>
              <span className="font-en font-black text-indigo-600">Hello! 👋</span> <span className="text-xs font-bold">سلام! من رزی هستم</span>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 pb-8 overflow-hidden" dir="ltr">
          <div className="flex gap-3 w-max animate-marquee text-[13px] font-bold" dir="rtl">
            {["🎧 شنیداری", "🗣️ مکالمه", "✍️ املا", "📖 خواندن", "🧠 گرامر", "🎮 بازی", "🏆 مسابقه", "📊 پیشرفت", "🎧 شنیداری", "🗣️ مکالمه", "✍️ املا", "📖 خواندن", "🧠 گرامر", "🎮 بازی", "🏆 مسابقه", "📊 پیشرفت"].map((x, i) => (
              <span key={i} className="whitespace-nowrap glass-strong rounded-full px-4 py-2">{x}</span>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 mt-6"><DailyReminder /></div>
      <NextStep />
      <DueCards bookWords={BOOK_WORDS} />

      {/* BOOKS */}
      <section className="max-w-7xl mx-auto px-4 mt-12">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl md:text-3xl font-black">📚 کتاب‌های Family and Friends</h2>
            <p className="text-slate-500 mt-1 text-sm">هر کتاب {faNum(STATS.lessons / STATS.books)} درس کامل با داستان، واژه، گرامر و آزمون — روی کتاب بزن و وارد درس شو</p>
          </div>
          <Link href="/books" className="text-indigo-600 font-black text-sm whitespace-nowrap">همه کتاب‌ها ←</Link>
        </div>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SEED_BOOKS.map((b) => (
            <Link key={b.slug} href={`/books/${b.slug}`} className="card-hover bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-lg group">
              <div className="relative">
                <ResponsiveImg src={b.cover} alt={b.titleFa} variant="cover" sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="h-44 w-full object-cover group-hover:scale-105 transition duration-500" />
                <span className="absolute top-3 right-3 text-xs font-black px-3 py-1 rounded-full text-white shadow" style={{ background: b.color }}>{b.cefr}</span>
                <span className="absolute bottom-3 right-3 text-xs font-black px-3 py-1 rounded-full bg-white/90">🎂 {b.age}</span>
              </div>
              <div className="p-5">
                <div className="font-black text-lg">{b.titleFa}</div>
                <div className="font-en text-xs text-slate-400 font-bold">{b.titleEn}</div>
                <p className="mt-2 text-[13px] text-slate-500 leading-6">{b.tagline}</p>
                <div className="mt-3 flex items-center gap-2 text-[12px] font-bold">
                  <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full">📖 {faNum(b.units.length)} درس</span>
                  <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full">🔤 {faNum(b.units.reduce((n, u) => n + u.vocab.length, 0))} واژه</span>
                  <span className="bg-amber-50 text-amber-700 px-3 py-1 rounded-full">📝 {faNum(b.units.reduce((n, u) => n + u.questions.length, 0))} تست</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* PATH */}
      <section className="max-w-7xl mx-auto px-4 mt-14">
        <h2 className="text-2xl md:text-3xl font-black text-center">🗺️ مسیر یادگیری در ۴ قدم</h2>
        <p className="text-center text-slate-500 text-sm mt-2">پیشنهاد هوشمند ما برای سریع‌ترین پیشرفت</p>
        <div className="mt-6 grid md:grid-cols-4 gap-4">
          {STEPS.map((s) => (
            <Link key={s.n} href={s.link} className="relative bg-white rounded-3xl p-6 border border-slate-100 shadow card-hover overflow-hidden">
              <div className={`absolute top-0 right-0 left-0 h-1.5 bg-gradient-to-l ${s.c}`} />
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${s.c} text-white grid place-items-center text-2xl font-black`}>{s.n}</div>
              <div className="mt-3 font-black text-lg">{s.t}</div>
              <div className="text-[13px] text-slate-500 leading-6 mt-1">{s.d}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* ROADMAP + TIP OF DAY */}
      <section className="max-w-7xl mx-auto px-4 mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link href="/roadmap" className="rounded-[2rem] btn-magic text-white p-6 flex gap-4 items-center card-hover">
          <span className="text-5xl">🗺️</span>
          <span><span className="block font-black text-xl">نقشه راه صفر تا صد</span><span className="block text-white/80 text-[13px] mt-1 leading-6">۸ مرحله از الفبا تا مکالمه روان + ۱۰۰ واژه اول — پیشرفتت خودکار تیک می‌خورد!</span></span>
        </Link>
        <TipOfDay />
        <IdiomOfDay />
        <SituationOfDay />
      </section>

      {/* LEARNING TOOLS */}
      <section className="max-w-7xl mx-auto px-4 mt-14">
        <h2 className="text-2xl md:text-3xl font-black text-center">🧰 جعبه‌ابزار یادگیری</h2>
        <p className="text-center text-slate-500 text-sm mt-2">برای هر مهارت یک تمرین جدا: واژه، موقعیت، نوشتن، شنیدن</p>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { e: "🗂️", t: "واژه‌نامهٔ موضوعی", d: `${faNum(ALL_PACK_WORDS.length)} واژه در ${faNum(WORD_PACKS.length)} بسته`, href: "/vocabulary", c: "from-lime-400 to-emerald-600" },
            { e: "🗣️", t: "جمله‌های موقعیتی", d: `${faNum(SITUATIONS.length)} موقعیت روزمره`, href: "/situations", c: "from-teal-400 to-cyan-600" },
            { e: "✍️", t: "تمرین نوشتن", d: `${faNum(WRITING_PROMPTS.length)} موضوع + تصحیح فوری`, href: "/writing", c: "from-amber-400 to-orange-600" },
            { e: "🪄", t: "تصحیح‌گر نوشته", d: "متن آزاد بنویس؛ گرامر، املا و نقطه‌گذاری را تصحیح می‌کند", href: "/writing-check", c: "from-violet-500 to-fuchsia-600" },
            { e: "🎧", t: "تمرین شنیداری", d: "گوش کن و واژه را پیدا کن", href: "/listening", c: "from-indigo-400 to-blue-700" },
            { e: "🧩", t: "فعل‌های عبارتی", d: `${faNum(STATS.phrasalVerbs)} فعل + مثال`, href: "/phrasal-verbs", c: "from-fuchsia-400 to-purple-600" },
            { e: "🔀", t: "کلمات گیج‌کننده", d: `${faNum(STATS.confusingPairs)} جفت کلمه`, href: "/confusing-words", c: "from-rose-400 to-pink-600" },
            { e: "🕰️", t: "۱۲ زمان انگلیسی", d: "فرمول + مثال + اشتباه", href: "/tenses", c: "from-orange-400 to-red-600" },
            { e: "🚫", t: "اشتباه‌های رایج", d: `${faNum(STATS.mistakes)} غلط پرتکرار`, href: "/mistakes", c: "from-slate-500 to-slate-700" },
            { e: "🗓️", t: "مأموریت روزانه", d: "واژه، اصطلاح، نکته و چالش ۵ سوالی هر روز", href: "/daily", c: "from-amber-400 to-orange-600" },
            { e: "🎧", t: "تمرین دیکته", d: `${faNum(STATS.dictationSentences)} جمله با تصحیح کلمه‌به‌کلمه`, href: "/dictation", c: "from-sky-400 to-indigo-600" },
            { e: "🔁", t: "تمرین ترجمه", d: `${faNum(STATS.translateSentences)} جملهٔ فارسی ← انگلیسی`, href: "/translate", c: "from-teal-400 to-emerald-600" },
            { e: "🖨️", t: "کاربرگ چاپی", d: `${faNum(STATS.worksheetSources)} درس و بسته + پاسخ‌نامه`, href: "/worksheets", c: "from-orange-400 to-rose-600" },
            { e: "💎", t: `${faNum(STATS.coreWords)} واژهٔ طلایی`, d: "شش باند + برنامهٔ ۷۰ روزه", href: "/core-words", c: "from-violet-500 to-indigo-600" },
            { e: "🎤", t: "تمرین صحبت", d: "تشخیص گفتار و تصحیح کلمه‌به‌کلمه", href: "/speaking", c: "from-rose-400 to-red-600" },
            { e: "🎧", t: "درک شنیداری", d: "متن گوش کن، سؤال‌ها را جواب بده", href: "/listening-comprehension", c: "from-cyan-400 to-blue-600" },
            { e: "📋", t: "آزمون آزمایشی", d: `۲۰ سؤال در ${faNum(STATS.examLevels)} سطح CEFR`, href: "/mock-exam", c: "from-emerald-400 to-teal-600" },
            { e: "🕳️", t: "تمرین جای خالی", d: "واژه را در بافت جمله پیدا کن", href: "/gap-fill", c: "from-teal-500 to-emerald-700" },
            { e: "🧭", t: "برنامه‌ساز شخصی", d: "برنامهٔ ۷ روزه بر اساس وقت و هدف تو", href: "/study-planner", c: "from-indigo-500 to-violet-700" },
            { e: "🔄", t: "تبدیل جمله", d: `${faNum(STATS.transformItems)} تمرین ساختار پیشرفته`, href: "/transform", c: "from-purple-500 to-violet-700" },
            { e: "📓", t: "دفتر اشتباهاتم", d: "مرور فاصله‌دار غلط‌های خودت", href: "/error-log", c: "from-pink-500 to-rose-700" },
            { e: "🎬", t: "انیمیشن و فیلم", d: "انیمیشن‌های آموزشی + کانال‌های ویدیویی", href: "/media", c: "from-rose-400 to-red-600" },
          ].map((x) => (
            <Link key={x.t} href={x.href} className="bg-white rounded-3xl p-5 border border-slate-100 shadow card-hover">
              <div className={`w-14 h-14 rounded-2xl grid place-items-center text-3xl text-white shadow-lg bg-gradient-to-br ${x.c}`}>{x.e}</div>
              <div className="mt-3 font-black">{x.t}</div>
              <div className="text-[13px] text-slate-500 leading-6 mt-1">{x.d}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-4 mt-14" style={{ contentVisibility: "auto", containIntrinsicSize: "0 800px" }}>
        <h2 className="text-2xl md:text-3xl font-black text-center">⚡ چرا لینگو فمیلی پیشرفته‌ترین است؟</h2>
        <p className="text-center text-slate-500 text-sm mt-2">{faNum(FEATURES.length)} قابلیت که همه پیشنهادها را یکجا اجرا می‌کند</p>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((f, i) => (
            <div key={f.t} className="shine bg-white rounded-3xl p-5 border border-slate-100 shadow card-hover group">
              <div className={`w-14 h-14 rounded-2xl grid place-items-center text-3xl shadow-lg bg-gradient-to-br ${["from-orange-400 to-pink-500", "from-blue-500 to-indigo-600", "from-emerald-400 to-teal-600", "from-fuchsia-500 to-purple-600", "from-amber-400 to-orange-500", "from-cyan-400 to-blue-600", "from-rose-400 to-pink-600", "from-violet-500 to-purple-700", "from-yellow-400 to-amber-600", "from-indigo-400 to-blue-600"][i % 10]} group-hover:scale-110 group-hover:-rotate-6 transition-transform`}>{f.e}</div>
              <div className="mt-3 font-black">{f.t}</div>
              <div className="text-[13px] text-slate-500 leading-6 mt-1">{f.d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* STUDY PLAN */}
      <section className="max-w-7xl mx-auto px-4 mt-14">
        <div className="rounded-[2rem] overflow-hidden bg-slate-900 text-white grid lg:grid-cols-2">
          <div className="p-8 md:p-12">
            <div className="text-amber-300 font-black text-sm">💡 پیشنهاد طلایی مشاور آموزشی</div>
            <h3 className="mt-2 text-2xl md:text-3xl font-black leading-10">برنامه ۱۵ دقیقه‌ای روزانه = ۳ برابر حفظی بیشتر</h3>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-300">
              <li>🌅 <b className="text-white">۵ دقیقه واژه:</b> ۵ فلش‌کارت جدید با تلفظ بلند + مثال بساز</li>
              <li>🎧 <b className="text-white">۵ دقیقه داستان:</b> یک بار گوش بده، یک بار با صدای بلند بخوان (شدویینگ)</li>
              <li>🎮 <b className="text-white">۵ دقیقه بازی:</b> یک بازی املا یا حافظه برای تثبیت همان درس</li>
              <li>🏆 <b className="text-white">آخر هفته:</b> آزمون یک درس + مرور لایتنر کلمات قرمز</li>
            </ul>
            <div className="mt-6 flex gap-3">
              <Link href="/flashcards" className="px-6 py-3 rounded-2xl bg-amber-400 text-slate-900 font-black">شروع مرور امروز 🃏</Link>
              <Link href="/progress" className="px-6 py-3 rounded-2xl bg-white/10 font-black border border-white/20">داشبورد من 📊</Link>
            </div>
          </div>
          <div className="relative min-h-[280px]">
            <ResponsiveImg src="/images/story-family.jpg" variant="photo" sizes="(min-width: 1024px) 640px, 100vw" className="absolute inset-0 w-full h-full object-cover" alt="خانواده در حال مطالعه" />
            <div className="absolute inset-0 bg-gradient-to-l from-slate-900 via-slate-900/30 to-transparent" />
          </div>
        </div>
      </section>

      <AdaptiveNext />

      {/* PWA INSTALL */}
      <section className="max-w-4xl mx-auto px-4 mt-14">
        <InstallPwa variant="card" />
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 mt-14 text-center">
        <div className="rounded-[2rem] btn-magic text-white p-10">
          <div className="text-5xl anim-wiggle inline-block">🚀</div>
          <h3 className="mt-3 text-2xl md:text-3xl font-black">همین امروز اولین داستان را بخوان!</h3>
          <p className="mt-2 text-white/80 text-sm">بدون ثبت‌نام • رایگان • با تصویر و تلفظ • فقط ۵ دقیقه</p>
          <div className="mt-5 flex justify-center gap-3 flex-wrap">
            <Link href="/books/starter" className="px-7 py-3 rounded-2xl bg-white text-indigo-700 font-black">شروع از استارتر 👶</Link>
            <Link href="/games" className="px-7 py-3 rounded-2xl bg-black/25 font-black border border-white/30">بازی کنم 🎮</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
