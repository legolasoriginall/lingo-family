/**
 * زبان کارکردی (Functional English): ۷۲ کارکرد × ۳ سطح رسمیت.
 * برای پاسخ به «این را مؤدبانه چطور بگویم؟» — همان معنا در سه لحن.
 */
import { FUNCTIONS_MORE } from "./functions-more";

export type FuncCat =
  | "درخواست" | "اجازه" | "پیشنهاد" | "دعوت" | "رد کردن" | "عذرخواهی"
  | "شکایت" | "موافقت" | "مخالفت" | "نظر" | "توضیح" | "تشکر"
  | "تبریک" | "همدردی" | "شروع و پایان" | "مدیریت گفتگو";

export type FuncItem = {
  id: string;
  cat: FuncCat;
  fa: string;
  formal: string;
  neutral: string;
  casual: string;
  tip?: string;
};

export const FUNC_CATS: FuncCat[] = [
  "درخواست", "اجازه", "پیشنهاد", "دعوت", "رد کردن", "عذرخواهی",
  "شکایت", "موافقت", "مخالفت", "نظر", "توضیح", "تشکر",
  "تبریک", "همدردی", "شروع و پایان", "مدیریت گفتگو",
];

export const FUNC_CAT_ICONS: Record<FuncCat, string> = {
  "درخواست": "🙏", "اجازه": "🔑", "پیشنهاد": "💡", "دعوت": "🎉", "رد کردن": "🙅",
  "عذرخواهی": "😔", "شکایت": "📣", "موافقت": "✅", "مخالفت": "↔️", "نظر": "💬",
  "توضیح": "🔍", "تشکر": "🙌", "تبریک": "🥳", "همدردی": "🤝", "شروع و پایان": "🚪",
  "مدیریت گفتگو": "🎛️",
};

const F = (
  id: string, cat: FuncCat, fa: string,
  formal: string, neutral: string, casual: string, tip?: string,
): FuncItem => ({ id, cat, fa, formal, neutral, casual, tip });

const FUNCTIONS_BASE: FuncItem[] = [
  /* درخواست */
  F("fn-req-help", "درخواست", "کمک خواستن", "Could you possibly help me with this form?", "Could you help me with this, please?", "Can you give me a hand?", "هر چه جمله بلندتر و مجهول‌تر، رسمی‌تر."),
  F("fn-req-repeat", "درخواست", "درخواست تکرار", "I'm sorry, could you repeat that, please?", "Sorry, can you say that again?", "Sorry, what?", "در موقعیت رسمی هرگز فقط «What?» نگو."),
  F("fn-req-time", "درخواست", "وقت بیشتر خواستن", "Would it be possible to have a little more time?", "Could I have a few more minutes, please?", "Can I have a bit more time?", ""),
  /* اجازه */
  F("fn-perm-enter", "اجازه", "اجازهٔ ورود", "May I come in?", "Can I come in?", "Mind if I come in?", "May فقط برای رسمی؛ Can برای روزمره."),
  F("fn-perm-use", "اجازه", "اجازهٔ استفاده", "Would you mind if I used your phone?", "Can I use your phone, please?", "Can I borrow your phone?", "Would you mind if I + گذشته — ساختار ثابت."),
  F("fn-perm-leave", "اجازه", "اجازهٔ رفتن", "May I be excused?", "Can I go now, please?", "I'm off, OK?", "May I be excused در کلاس/جلسه رسمی."),
  /* پیشنهاد */
  F("fn-sug-plan", "پیشنهاد", "پیشنهاد برنامه", "I would suggest that we meet on Monday.", "How about meeting on Monday?", "Let's meet Monday.", "How about + ing."),
  F("fn-sug-help", "پیشنهاد", "پیشنهاد کمک", "Would you like me to carry that?", "Shall I help you with that?", "Need a hand?", "Shall I…؟ برای پیشنهاد کمک."),
  F("fn-sug-idea", "پیشنهاد", "پیشنهاد ایده", "Perhaps we could try a different approach.", "Why don't we try another way?", "What if we try something else?", ""),
  /* دعوت */
  F("fn-inv-party", "دعوت", "دعوت به مهمانی", "We would be delighted if you could join us on Friday.", "Would you like to come to my party on Friday?", "Come to my party on Friday!", ""),
  F("fn-inv-meal", "دعوت", "دعوت به غذا", "Would you care to join us for dinner?", "Would you like to have dinner with us?", "Want to grab dinner?", "grab dinner = محاوره‌ای برای غذا خوردن."),
  F("fn-inv-walk", "دعوت", "دعوت به تفریح", "I was wondering if you would like to go for a walk.", "Would you like to go for a walk?", "Up for a walk?", "I was wondering if… = نرم‌ترین شکل درخواست."),
  /* رد کردن */
  F("fn-ref-invite", "رد کردن", "رد دعوت", "I'm afraid I won't be able to attend.", "I'm sorry, I can't make it.", "Sorry, can't. Rain check?", "can't make it = نمی‌توانم بیایم."),
  F("fn-ref-offer", "رد کردن", "رد پیشنهاد", "That's very kind of you, but I must decline.", "No, thank you. I'm fine.", "I'm good, thanks.", "I'm good, thanks = نه ممنون (محاوره)."),
  F("fn-ref-opinion", "رد کردن", "مخالفت نرم", "I see your point; however, I'm not entirely convinced.", "I'm not sure I agree.", "Hmm, I don't know about that.", ""),
  /* عذرخواهی */
  F("fn-apol-late", "عذرخواهی", "عذرخواهی برای تأخیر", "Please accept my apologies for the delay.", "I'm really sorry I'm late.", "Sorry I'm late!", "بعد از عذرخواهی، دلیل کوتاه + جبران را بگو."),
  F("fn-apol-mistake", "عذرخواهی", "عذرخواهی برای اشتباه", "I apologise for the error; I will correct it immediately.", "I'm sorry, that was my mistake.", "My bad — I'll fix it.", "My bad فقط محاوره و بین دوستان."),
  F("fn-apol-misunder", "عذرخواهی", "عذرخواهی برای سوءتفاهم", "I apologise for the misunderstanding.", "Sorry for the confusion.", "Sorry, my fault!", ""),
  /* شکایت */
  F("fn-comp-service", "شکایت", "شکایت از خدمات", "I would like to make a complaint about the service.", "I'm not happy with the service.", "This isn't great, honestly.", "شکایت رسمی: I would like to + نام‌بردن از مشکل."),
  F("fn-comp-noise", "شکایت", "شکایت از سر و صدا", "I'm afraid the noise is rather disturbing.", "Could you keep the noise down, please?", "Bit loud, isn't it?", "rather = نسبتاً؛ نرم‌کنندهٔ لحن."),
  F("fn-comp-order", "شکایت", "پیگیری سفارش", "I am writing to enquire about my order.", "I still haven't received my order.", "Where's my order?", "در ایمیل: I am writing to… ساختار استاندارد."),
  /* موافقت */
  F("fn-agree-strong", "موافقت", "موافقت کامل", "I entirely agree with your proposal.", "I completely agree.", "Totally!", ""),
  F("fn-agree-part", "موافقت", "موافقت نسبی", "I agree to a certain extent.", "I agree, but with one small doubt.", "Yeah, kind of.", "to a certain extent = تا حدی."),
  F("fn-agree-sug", "موافقت", "موافقت با پیشنهاد", "That sounds like an excellent idea.", "That sounds good to me.", "Sounds great!", ""),
  /* مخالفت */
  F("fn-dis-polite", "مخالفت", "مخالفت مؤدبانه", "I'm afraid I have to disagree.", "I don't think that's quite right.", "No way!", "در مخالفت، اول یک نکتهٔ درست طرف را تأیید کن."),
  F("fn-dis-alt", "مخالفت", "ارائهٔ گزینهٔ دیگر", "An alternative might be to postpone the meeting.", "Maybe we could do it another way.", "Or we could just wait.", ""),
  F("fn-dis-soft", "مخالفت", "مخالفت نرم و محترمانه", "I take your point, though I see it differently.", "I see what you mean, but...", "Fair, but...", "I take your point = حرفت را می‌پذیرم."),
  /* نظر */
  F("fn-op-ask", "نظر", "پرسیدن نظر", "What is your view on this matter?", "What do you think?", "Thoughts?", "Thoughts? = نظرت؟ (کوتاه و محاوره)."),
  F("fn-op-give", "نظر", "دادن نظر", "In my view, this is the best option.", "I think it's the best option.", "I reckon it's the best one.", "In my view = از نظر من (رسمی)."),
  F("fn-op-hedge", "نظر", "نظر با احتیاط", "It could be argued that the plan is risky.", "It might be a bit risky.", "Could be risky, maybe.", "might / could / perhaps = احتیاط در ادعا."),
  /* توضیح */
  F("fn-cl-ask", "توضیح", "توضیح خواستن", "Could you clarify what you mean by that?", "What do you mean exactly?", "Wait, what?", "clarify = روشن‌تر کردن."),
  F("fn-cl-give", "توضیح", "توضیح دادن", "To put it another way, we need more time.", "What I mean is we need more time.", "I mean, we need time.", "To put it another way = به عبارت دیگر."),
  F("fn-cl-check", "توضیح", "بررسی فهم", "Does that make sense to you?", "Is that clear?", "Get it?", "Does that make sense? مؤدبانه‌تر از Is that clear? است."),
  /* تشکر */
  F("fn-th-formal", "تشکر", "تشکر رسمی", "I am most grateful for your assistance.", "Thank you very much for your help.", "Thanks a lot!", ""),
  F("fn-th-reply", "تشکر", "پاسخ به تشکر", "You're most welcome.", "You're welcome.", "No problem!", "در بریتانیا Cheers! هم پاسخ رایج است."),
  F("fn-th-small", "تشکر", "تشکر کوچک", "Much appreciated.", "Thanks, that's kind.", "Cheers!", "Much appreciated در ایمیل کاری بسیار رایج است."),
  /* تبریک */
  F("fn-cg-success", "تبریک", "تبریک موفقیت", "Please accept my congratulations on your success.", "Congratulations on passing your exam!", "Nice one — congrats!", "congratulations on + اسم/ing."),
  F("fn-cg-bday", "تبریک", "تبریک تولد", "Many happy returns of the day.", "Happy birthday! Have a lovely day.", "Happy birthday!", "Many happy returns = عبارت رسمی تولد."),
  F("fn-cg-wish", "تبریک", "آرزوی موفقیت", "I wish you every success in your new role.", "Good luck with your new job!", "Knock 'em dead!", "Knock 'em dead = محاوره‌ای برای «بترکون»."),
  /* همدردی */
  F("fn-sy-loss", "همدردی", "تسلیت", "Please accept my deepest condolences.", "I'm so sorry for your loss.", "I'm really sorry.", "condolences = تسلیت (رسمی)."),
  F("fn-sy-ill", "همدردی", "دلجویی بیماری", "I hope you have a speedy recovery.", "Get well soon!", "Feel better!", ""),
  F("fn-sy-hard", "همدردی", "همدلی در سختی", "That must have been very difficult.", "That sounds really hard.", "That's rough.", "must have been = باید خیلی سخت بوده باشد."),
  /* شروع و پایان */
  F("fn-sp-intro", "شروع و پایان", "شروع مکالمه", "Good morning. May I introduce myself?", "Hi, I'm Sara. Nice to meet you.", "Hey, I'm Sara!", ""),
  F("fn-sp-close", "شروع و پایان", "پایان مکالمه", "Thank you for your time. I look forward to hearing from you.", "It was nice talking to you.", "Catch you later!", "I look forward to hearing from you = منتظر پاسخ شما هستم."),
  F("fn-sp-topic", "شروع و پایان", "تغییر موضوع", "Moving on to the next point...", "By the way, did you hear about...?", "Anyway, guess what?", "By the way = راستی."),
  /* مدیریت گفتگو */
  F("fn-mg-interrupt", "مدیریت گفتگو", "میان حرف پریدن", "May I interrupt for a moment?", "Sorry to jump in, but...", "Hold on —", "jump in = وسط حرف آمدن."),
  F("fn-mg-time", "مدیریت گفتگو", "خرید زمان", "Let me think for a moment.", "Let me see...", "Hmm, gimme a sec.", "سکوت پر کردن، نشانهٔ تسلط است."),
  F("fn-mg-summary", "مدیریت گفتگو", "جمع‌بندی", "To sum up, we have agreed on three points.", "So, to summarise...", "So, yeah, that's it.", "To sum up = در جمع‌بندی."),
];

export const FUNCTIONS: FuncItem[] = [...FUNCTIONS_BASE, ...FUNCTIONS_MORE];

export function searchFunctions(q: string, cat: string): FuncItem[] {
  const needle = q.trim().toLowerCase();
  return FUNCTIONS.filter((f) => {
    if (cat !== "همه" && f.cat !== cat) return false;
    if (!needle) return true;
    return (
      f.fa.includes(q.trim()) ||
      f.formal.toLowerCase().includes(needle) ||
      f.neutral.toLowerCase().includes(needle) ||
      f.casual.toLowerCase().includes(needle)
    );
  });
}

/** نزدیک‌ترین کارکرد به یک توصیف فارسی («عذرخواهی»، «رد کردن دعوت»، …). */
export function findFunction(text: string): FuncItem | null {
  const t = text.trim();
  if (!t) return null;
  const byId = FUNCTIONS.find((f) => f.id === t);
  if (byId) return byId;
  const exact = FUNCTIONS.find((f) => f.fa === t);
  if (exact) return exact;
  const contains = FUNCTIONS.find((f) => t.includes(f.fa) || f.fa.includes(t));
  if (contains) return contains;
  const byCat = FUNCTIONS.filter((f) => t.includes(f.cat));
  if (byCat.length) return byCat[0];
  return null;
}
