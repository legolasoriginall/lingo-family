import type { FuncItem, FuncCat } from "./functions";

const F = (
  id: string, cat: FuncCat, fa: string,
  formal: string, neutral: string, casual: string, tip?: string,
): FuncItem => ({ id, cat, fa, formal, neutral, casual, tip });

/** ۲۴ کارکرد زبانی تازه در دسته‌های موجود — مکمل ۴۸ کارکرد قبلی. */
export const FUNCTIONS_MORE: FuncItem[] = [
  /* درخواست */
  F("fn-req-info", "درخواست", "درخواست اطلاعات", "I would be grateful if you could provide further details.", "Could you give me more information, please?", "Tell me more about it.", "I would be grateful if… = رسمی‌ترین شکل درخواست."),
  F("fn-req-directions", "درخواست", "پرسیدن آدرس", "Excuse me, could you direct me to the station?", "Excuse me, how do I get to the station?", "Hey, where's the station?", "Excuse me شروع امن برای غریبه‌هاست."),
  F("fn-req-discount", "درخواست", "درخواست تخفیف", "Would you consider offering a small discount?", "Is there any discount available?", "Any chance of a deal?", "Any chance of…? = امکانی هست…؟ (محاوره)"),
  /* اجازه */
  F("fn-perm-photo", "اجازه", "اجازهٔ عکس گرفتن", "Would it be all right if I took a photo?", "Is it OK to take a photo here?", "Can I snap a pic?", "snap a pic = عکس گرفتن (خیلی خودمانی)."),
  F("fn-perm-sit", "اجازه", "اجازهٔ نشستن", "Do you mind if I join you?", "Is this seat free?", "Anyone sitting here?", "Is this seat free? رایج‌ترین شکل در کافه است."),
  /* پیشنهاد */
  F("fn-sug-split", "پیشنهاد", "پیشنهاد تقسیم هزینه", "Perhaps we could split the bill.", "Shall we split the bill?", "Let's go Dutch.", "go Dutch = هر کس سهم خودش را بدهد."),
  F("fn-sug-break", "پیشنهاد", "پیشنهاد استراحت", "I suggest we take a short break.", "How about a quick break?", "Let's take five.", "take five = پنج دقیقه استراحت (اصطلاح کاری)."),
  /* دعوت */
  F("fn-inv-coffee", "دعوت", "دعوت به قهوه", "I was wondering if you would join me for coffee.", "Would you like to grab a coffee?", "Coffee sometime?", "grab a coffee = یک قهوهٔ سریع و دوستانه."),
  /* رد کردن */
  F("fn-ref-food", "رد کردن", "رد مؤدبانهٔ غذا", "Thank you, but I couldn't possibly eat another bite.", "No more for me, thanks. It was delicious.", "I'm stuffed, thanks!", "تعریف از غذا قبل از رد کردن، رد را نرم می‌کند."),
  F("fn-ref-request", "رد کردن", "رد درخواست کاری", "I'm afraid that won't be possible at this time.", "Sorry, I can't do that right now.", "Can't right now, sorry.", "at this time یعنی «فعلاً نه» — راه را کامل نمی‌بندد."),
  /* عذرخواهی */
  F("fn-apol-forget", "عذرخواهی", "عذرخواهی برای فراموشی", "I sincerely apologise for the oversight.", "I'm so sorry — it completely slipped my mind.", "Oops, totally forgot!", "slip one's mind = از یاد رفتن."),
  /* شکایت */
  F("fn-comp-cold", "شکایت", "شکایت از غذای سرد", "I'm afraid my meal is rather cold. Would you mind reheating it?", "Excuse me, my food is cold. Could you heat it up?", "Hey, this is cold — can you warm it up?", "I'm afraid… شکایت را مؤدبانه شروع می‌کند."),
  F("fn-comp-wait", "شکایت", "شکایت از انتظار طولانی", "I have been waiting for quite some time now.", "Excuse me, I've been waiting for twenty minutes.", "I've been waiting forever!", "حال کامل استمراری برای انتظارِ در جریان."),
  /* موافقت */
  F("fn-agree-plan", "موافقت", "موافقت با برنامه", "That arrangement suits me perfectly.", "That works for me.", "Sounds good!", "That works for me پاسخ طلایی هماهنگی قرار است."),
  /* مخالفت */
  F("fn-dis-fact", "مخالفت", "تصحیح مؤدبانهٔ اطلاعات", "I believe there may be a slight misunderstanding.", "Actually, I think it's a bit different.", "Nah, that's not quite right.", "Actually شروع رایج تصحیح مؤدبانه است."),
  /* نظر */
  F("fn-op-prefer", "نظر", "بیان ترجیح", "I would personally prefer the second option.", "I'd rather go with the second one.", "Second one, for sure.", "would rather + فعل ساده (بدون to)."),
  /* توضیح */
  F("fn-cl-reason", "توضیح", "توضیح دلیل تأخیر", "The delay was due to circumstances beyond my control.", "Sorry I'm late — the traffic was terrible.", "Traffic was a nightmare!", "due to = به دلیل (رسمی)."),
  /* تشکر */
  F("fn-th-gift", "تشکر", "تشکر برای هدیه", "I am truly grateful for your thoughtful gift.", "Thank you so much for the present — I love it!", "Wow, you shouldn't have!", "You shouldn't have! = راضی نبودم زحمت بکشی! (تشکر صمیمی)"),
  /* تبریک */
  F("fn-cg-job", "تبریک", "تبریک شغل جدید", "Please accept my congratulations on your new position.", "Congratulations on the new job!", "You got the job? Awesome!", "congratulations on + چیز."),
  /* همدردی */
  F("fn-sy-badnews", "همدردی", "واکنش به خبر بد", "I'm terribly sorry to hear that.", "I'm really sorry to hear that.", "Oh no, that sucks.", "I'm sorry to hear that پاسخ امن به هر خبر بد."),
  /* شروع و پایان */
  F("fn-sp-followup", "شروع و پایان", "پیگیری مکالمهٔ قبلی", "Further to our conversation last week...", "Following up on our chat last week...", "So, about last week...", "follow up on = پیگیری کردن."),
  /* مدیریت گفتگو */
  F("fn-mg-clarify", "مدیریت گفتگو", "درخواست شفاف‌سازی", "Could you clarify what you mean by that?", "What do you mean exactly?", "Wait, what do you mean?", "What do you mean? بدون لحن تند، سؤال خالص است."),
  F("fn-mg-back", "مدیریت گفتگو", "برگشت به موضوع اصلی", "If I may, I'd like to return to the main point.", "Anyway, back to the topic...", "So, where were we?", "Where were we? = کجا بودیم؟ (بعد از قطع شدن حرف)"),
  F("fn-mg-check", "مدیریت گفتگو", "مطمئن شدن از فهم طرف مقابل", "Please let me know if anything is unclear.", "Does that make sense?", "You with me?", "Does that make sense? مؤدبانه‌تر از Understand? است."),
];