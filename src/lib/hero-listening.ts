/** تمرین شنیداری کوتاه برای هر درس دورهٔ صفر تا صد: متن انگلیسی + ترجمهٔ فارسی. */

import { ERROR_LOG_KEY, readErrorLog, upsertErrors } from "./error-log";

export type HeroListening = { en: string; fa: string };

export const HERO_LISTENING: Record<string, HeroListening> = {
  "a1-hello": {
    en: "Hi! My name is Reza. I am a teacher and I live in Mashhad.",
    fa: "سلام! اسم من رضا است. معلم هستم و در مشهد زندگی می‌کنم.",
  },
  "a1-alphabet": {
    en: "Can you spell your street name? It has eight letters.",
    fa: "می‌توانی نام خیابانت را هجی کنی؟ هشت حرف دارد.",
  },
  "a1-numbers": {
    en: "I am fifteen years old. My sister is thirty and my brother is seven.",
    fa: "من پانزده سال دارم. خواهرم سی ساله است و برادرم هفت ساله.",
  },
  "a1-family": {
    en: "My family has four people. My mother is a nurse and my father is a driver.",
    fa: "خانوادهٔ من چهار نفر است. مادرم پرستار است و پدرم راننده.",
  },
  "a1-colors-objects": {
    en: "My bag is green and my shoes are white. The book on the table is red.",
    fa: "کیسهٔ من سبز است و کفش‌هایم سفید. کتاب روی میز قرمز است.",
  },
  "a2-routine": {
    en: "I usually cook dinner at seven and read a book before bed.",
    fa: "معمولاً ساعت هفت شام می‌پزم و پیش از خواب کتاب می‌خوانم.",
  },
  "a2-past": {
    en: "Yesterday I visited my grandparents and helped them in the garden.",
    fa: "دیروز به دیدن پدربزرگ و مادربزرگ رفتم و در باغ به آن‌ها کمک کردم.",
  },
  "a2-shopping": {
    en: "Excuse me, do you have this jacket in blue? I will pay in cash.",
    fa: "ببخشید، این کاپشن را در رنگ آبی دارید؟ نقدی پرداخت می‌کنم.",
  },
  "a2-directions": {
    en: "How do I get to the train station? Go straight, then turn left at the bank.",
    fa: "چطور به ایستگاه قطار بروم؟ مستقیم برو، بعد سر بانک به چپ بپیچ.",
  },
  "a2-weather": {
    en: "The sky is cloudy and it may snow tonight. Take a warm coat.",
    fa: "آسمان ابری است و ممکن است امشب برف بیاید. کت گرم بپوش.",
  },
  "b1-opinion": {
    en: "I think online classes save time, but they need good discipline.",
    fa: "فکر می‌کنم کلاس‌های آنلاین وقت را ذخیره می‌کنند، اما نظم خوبی می‌خواهند.",
  },
  "b1-present-perfect": {
    en: "She has finished her report, so she can go home now.",
    fa: "او گزارشش را تمام کرده است، پس حالا می‌تواند به خانه برود.",
  },
  "b1-future": {
    en: "I am meeting my friend at five. After that, I will cook dinner.",
    fa: "ساعت پنج با دوستم قرار دارم. بعد از آن شام می‌پزم.",
  },
  "b1-travel": {
    en: "We are going to the airport at eight. The flight leaves at ten.",
    fa: "ساعت هشت به فرودگاه می‌رویم. پرواز ساعت ده پرواز می‌کند.",
  },
  "b1-health": {
    en: "My brother has a fever today. He should rest and drink water.",
    fa: "برادرم امروز تب دارد. باید استراحت کند و آب بنوشد.",
  },
  "b2-conditionals": {
    en: "If she studied more, she would pass the exam. If it is sunny, we will go out.",
    fa: "اگر بیشتر درس می‌خواند، در آزمون قبول می‌شد. اگر آفتابی باشد، بیرون می‌رویم.",
  },
  "b2-passive": {
    en: "The old house was painted last week. The new bridge will be opened soon.",
    fa: "خانهٔ قدیمی هفتهٔ گذشته رنگ شد. پل جدید به‌زودی افتتاح می‌شود.",
  },
  "b2-formal": {
    en: "Dear Ms Brown, I am writing to request more information about the workshop. Thank you for your time.",
    fa: "خانم براون عزیز، می‌نویسم تا اطلاعات بیشتری دربارهٔ کارگاه بخواهم. از وقت شما متشکرم.",
  },
  "b2-reported": {
    en: "The manager said that the meeting was cancelled. She asked us to wait.",
    fa: "مدیر گفت جلسه لغو شده است. از ما خواست منتظر بمانیم.",
  },
  "b2-argument": {
    en: "Firstly, public transport saves money. In conclusion, the city should invest more.",
    fa: "اول، حمل‌ونقل عمومی پول ذخیره می‌کند. در نتیجه، شهر باید بیشتر سرمایه‌گذاری کند.",
  },
  "c1-linking": {
    en: "The idea was simple; however, it needed more time. The road was closed; consequently, we arrived late.",
    fa: "ایده ساده بود؛ با این حال، وقت بیشتری می‌خواست. جاده بسته بود؛ در نتیجه دیر رسیدیم.",
  },
  "c1-hedging": {
    en: "The results may not be accurate. It seems that more research is needed.",
    fa: "نتایج ممکن است دقیق نباشند. به نظر می‌رسد پژوهش بیشتری لازم است.",
  },
  "c1-phrasal": {
    en: "They called off the trip at the last minute. I need time to catch up with the new software.",
    fa: "سفر را در آخرین لحظه لغو کردند. برای هم‌سطح شدن با نرم‌افزار جدید به وقت نیاز دارم.",
  },
  "c2-register": {
    en: "We regret to inform you that the flight has been cancelled. Sorry, they called it off.",
    fa: "متأسفانه به اطلاع می‌رسانیم که پرواز لغو شده است. ببخشید، آن را لغو کردند.",
  },
  "c2-idioms": {
    en: "He let the cat out of the bag about the surprise. The plan is on the back burner for now.",
    fa: "او راز سورپرایز را لو داد. این طرح فعلاً در اولویت پایین است.",
  },
  "c2-style": {
    en: "Never have I seen such a result. Not only did he win, but he also helped his team.",
    fa: "هرگز چنین نتیجه‌ای ندیده‌ام. نه تنها برنده شد، بلکه به تیمش هم کمک کرد.",
  },
  "c1-collocations": {
    en: "We need to make a decision today. He took full responsibility for the error.",
    fa: "باید امروز تصمیمی بگیریم. او مسئولیت کامل خطا را پذیرفت.",
  },
  "c2-connotation": {
    en: "She is determined, not stubborn. The flat is small but cozy.",
    fa: "او با اراده است، نه لجباز. آپارتمان کوچک است اما دنج.",
  },
  "c1-argument": {
    en: "Critics argue that the plan costs too much. This overlooks the long-term savings.",
    fa: "منتقدان می‌گویند طرح خیلی گران است. این نکته صرفه‌جویی بلندمدت را نادیده می‌گیرد.",
  },
  "c2-humor": {
    en: "Oh great, another deadline on Friday. I am not slow; I just like to think in extra detail.",
    fa: "عالی شد، یک مهلت دیگر در جمعه. کند نیستم؛ فقط جزئیات بیشتری را دوست دارم.",
  },
};

/** مورد شنیداری درس؛ اگر نبود، undefined. */
export function lessonListening(lessonId: string): HeroListening | undefined {
  return HERO_LISTENING[lessonId];
}

function lessonIdOf(x: unknown): string | undefined {
  if (typeof x === "string") return x;
  if (x && typeof x === "object") {
    const o = x as { id?: unknown; lessonId?: unknown; lesson?: unknown };
    if (typeof o.id === "string") return o.id;
    if (typeof o.lessonId === "string") return o.lessonId;
    if (typeof o.lesson === "string") return o.lesson;
  }
  return undefined;
}

function titleOf(x: unknown): string | undefined {
  if (x && typeof x === "object") {
    const o = x as { titleFa?: unknown; title?: unknown; titleEn?: unknown };
    if (typeof o.titleFa === "string") return o.titleFa;
    if (typeof o.title === "string") return o.title;
  }
  return undefined;
}

function storage(): Storage | null {
  try {
    if (typeof localStorage !== "undefined") return localStorage;
  } catch { /* ignore */ }
  try {
    const w = (globalThis as { window?: { localStorage?: Storage } }).window;
    if (w && w.localStorage) return w.localStorage;
  } catch { /* ignore */ }
  return null;
}

export function logListeningMiss(lessonOrId: unknown, item?: HeroListening, lessonTitle?: string): void {
  const id = lessonIdOf(lessonOrId);
  if (!id) return;
  const audio = item ?? lessonListening(id);
  if (!audio) return;
  const ls = storage();
  if (!ls) return;
  const title = lessonTitle ?? titleOf(lessonOrId);
  try {
    const existing = readErrorLog(ls.getItem(ERROR_LOG_KEY));
    const seeds = [{ wrong: `شنیداری: ${audio.en}`, right: audio.en, note: `درس: ${title ?? id} — شنیداری: متوجه نشدم. ترجمه: ${audio.fa}`, cat: "دورهٔ صفر تا صد" }];
    ls.setItem(ERROR_LOG_KEY, JSON.stringify(upsertErrors(existing, seeds)));
  } catch { /* ignore */ }
}

export function recordListeningMiss(...args: unknown[]): void {
  logListeningMiss(args[0] as any, args[1] as any, args[2] as any);
}

export function recordListeningUnderstanding(lessonOrId: unknown, understood: boolean, item?: HeroListening, lessonTitle?: string): void {
  if (understood) return;
  logListeningMiss(lessonOrId, item, lessonTitle);
}

export const recordListeningResult = recordListeningUnderstanding;
export const logListeningMisunderstood = logListeningMiss;
export const markListeningNotUnderstood = logListeningMiss;
