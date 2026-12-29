import type { SmallTalkItem, SmallTalkCat, SmallTalkLevel } from "./small-talk";

/** ۴۰ پرسش و پاسخ تازه در ۴ دستهٔ جدید: تلفن، خرید، سلامتی، فناوری. */
const S = (
  id: string, cat: SmallTalkCat, level: SmallTalkLevel,
  qEn: string, qFa: string, aEn: string, aFa: string, tip?: string,
): SmallTalkItem => ({ id, cat, level, qEn, qFa, aEn, aFa, tip });

export const SMALL_TALK_MORE: SmallTalkItem[] = [
  // ── تلفن ──
  S("st-tel-1", "تلفن", "A2", "Who's calling, please?", "ببخشید، شما چه کسی هستید؟", "This is Reza, Ali's brother.", "من رضا هستم، برادر علی.", "پشت تلفن می‌گوییم This is… نه I am…"),
  S("st-tel-2", "تلفن", "A2", "Can I take a message?", "می‌خواهید پیامی یادداشت کنم؟", "Yes, please ask him to call me back.", "بله، لطفاً بگویید با من تماس بگیرد.", "call back = دوباره تماس گرفتن."),
  S("st-tel-3", "تلفن", "A2", "Is now a good time to talk?", "الان وقت مناسبی برای صحبت است؟", "Sure, I have a few minutes.", "حتماً، چند دقیقه وقت دارم.", "پرسیدن این سؤال قبل از مکالمهٔ طولانی مؤدبانه است."),
  S("st-tel-4", "تلفن", "B1", "Sorry, the line is breaking up. Can you hear me?", "ببخشید، صدا قطع و وصل می‌شود. صدایم را داری؟", "Not very well. Let me call you back.", "نه خیلی خوب. بگذار دوباره زنگ بزنم.", "breaking up = قطع و وصل شدن صدا در تماس."),
  S("st-tel-5", "تلفن", "A2", "Could you speak up a little, please?", "ممکن است کمی بلندتر صحبت کنید؟", "Of course. Is this better?", "البته. الان بهتر است؟", "speak up = بلندتر حرف زدن؛ مؤدبانه‌تر از What?!"),
  S("st-tel-6", "تلفن", "B1", "Would you mind holding for a moment?", "ممکن است لحظه‌ای پشت خط بمانید؟", "No problem, take your time.", "مشکلی نیست، عجله‌ای نیست.", "hold = پشت خط ماندن؛ take your time = عجله نکن."),
  S("st-tel-7", "تلفن", "A2", "Did I wake you up?", "بیدارت کردم؟", "No, I was already awake.", "نه، خودم بیدار بودم.", "already قبل از صفت/قید می‌آید: was already awake."),
  S("st-tel-8", "تلفن", "B1", "How did you get my number?", "شماره‌ام را از کجا آوردی؟", "Sara gave it to me. I hope that's OK.", "سارا بهم داد. امیدوارم اشکالی نداشته باشد.", "I hope that's OK جمله را نرم و مؤدبانه می‌کند."),
  S("st-tel-9", "تلفن", "A2", "Are you still there?", "هنوز پشت خط هستی؟", "Yes, sorry. I was checking my calendar.", "بله، ببخشید. داشتم تقویمم را چک می‌کردم.", "گذشتهٔ استمراری برای کاری که همان لحظه در جریان بود."),
  S("st-tel-10", "تلفن", "B1", "Shall I put you on speaker?", "گوشی را روی بلندگو بگذارم؟", "Yes, that would be great. My hands are full.", "بله، عالی می‌شود. دست‌هایم بند است.", "on speaker = روی بلندگو؛ hands are full = سرم شلوغ است/دستم بند است."),
  // ── خرید ──
  S("st-shop-1", "خرید", "A1", "Can I help you find anything?", "کمکت کنم چیزی پیدا کنی؟", "Yes, I'm looking for a blue shirt.", "بله، دنبال یک پیراهن آبی می‌گردم.", "I'm looking for… = دنبال … می‌گردم."),
  S("st-shop-2", "خرید", "A2", "What size do you wear?", "چه سایزی می‌پوشی؟", "Medium, usually. Do you have this in large?", "معمولاً متوسط. این را در سایز بزرگ دارید؟", "in + سایز: do you have it in small?"),
  S("st-shop-3", "خرید", "A2", "Would you like to try it on?", "می‌خواهی پرو کنی؟", "Yes, please. Where's the fitting room?", "بله، لطفاً. اتاق پرو کجاست؟", "try on = پرو کردن؛ fitting room = اتاق پرو."),
  S("st-shop-4", "خرید", "A2", "Is this on sale?", "این حراج است؟", "Yes, it's thirty percent off.", "بله، سی درصد تخفیف دارد.", "percent off = درصد تخفیف؛ on sale = در حراج."),
  S("st-shop-5", "خرید", "B1", "Do you take credit cards?", "کارت اعتباری قبول می‌کنید؟", "Yes, or you can pay in cash.", "بله، یا می‌توانید نقدی پرداخت کنید.", "take = قبول کردن (پرداخت)؛ in cash = نقدی."),
  S("st-shop-6", "خرید", "A2", "Can I get a refund on this?", "می‌توانم این را پس بدهم و پولم را بگیرم؟", "Sure, do you have the receipt?", "حتماً، رسیدش را دارید؟", "refund = بازپرداخت؛ بدون receipt معمولاً نمی‌شود."),
  S("st-shop-7", "خرید", "B1", "It's a bit out of my budget.", "کمی از بودجه‌ام خارج است.", "We have a cheaper model over here.", "مدل ارزان‌تری آن طرف داریم.", "out of my budget مؤدبانه‌تر از It's too expensive است."),
  S("st-shop-8", "خرید", "A2", "Paper or plastic?", "کیسهٔ کاغذی یا پلاستیکی؟", "Neither, thanks. I brought my own bag.", "هیچ‌کدام، ممنون. کیف خودم را آوردم.", "سؤال رایج صندوقدار آمریکایی؛ own = مال خود."),
  S("st-shop-9", "خرید", "B1", "Does it come with a warranty?", "گارانتی هم دارد؟", "Yes, it has a two-year warranty.", "بله، دو سال گارانتی دارد.", "two-year با خط تیره و بدون s صفت می‌سازد."),
  S("st-shop-10", "خرید", "A2", "Would you like a bag?", "کیسه می‌خواهید؟", "Yes, please. And could I have a gift receipt?", "بله، لطفاً. و رسید هدیه هم می‌دهید؟", "gift receipt رسیدی است که قیمت را نشان نمی‌دهد."),
  // ── سلامتی ──
  S("st-health-1", "سلامتی", "A2", "You look tired. Are you OK?", "خسته به نظر می‌رسی. خوبی؟", "I didn't sleep well last night.", "دیشب خوب نخوابیدم.", "look + صفت = به نظر رسیدن."),
  S("st-health-2", "سلامتی", "A2", "Do you exercise regularly?", "مرتب ورزش می‌کنی؟", "I walk for half an hour every day.", "هر روز نیم ساعت پیاده‌روی می‌کنم.", "for + مدت زمان: for half an hour."),
  S("st-health-3", "سلامتی", "B1", "Have you seen a doctor about it?", "برای این موضوع دکتر رفته‌ای؟", "Not yet. I have an appointment on Tuesday.", "هنوز نه. سه‌شنبه وقت ویزیت دارم.", "appointment = وقت ملاقات/ویزیت."),
  S("st-health-4", "سلامتی", "A2", "Are you feeling better today?", "امروز بهتری؟", "Much better, thanks for asking.", "خیلی بهترم، ممنون که پرسیدی.", "much better = خیلی بهتر؛ thanks for asking مؤدبانه است."),
  S("st-health-5", "سلامتی", "B1", "Do you drink enough water?", "به اندازه آب می‌نوشی؟", "I try to. I keep a bottle on my desk.", "سعی می‌کنم. یک بطری روی میزم نگه می‌دارم.", "try to بدون فعل بعدش یعنی «سعی می‌کنم انجامش بدهم»."),
  S("st-health-6", "سلامتی", "A2", "Are you allergic to anything?", "به چیزی حساسیت داری؟", "Yes, I'm allergic to nuts.", "بله، به آجیل حساسیت دارم.", "allergic to + چیز؛ در سفر گفتنش حیاتی است."),
  S("st-health-7", "سلامتی", "B1", "You should take a break.", "باید استراحت کنی.", "You're right. I've been working since eight.", "حق با توست. از ساعت هشت دارم کار می‌کنم.", "have been + ing برای کاری که تا حالا ادامه داشته."),
  S("st-health-8", "سلامتی", "A2", "Did you have breakfast?", "صبحانه خوردی؟", "Yes, I never skip breakfast.", "بله، هیچ‌وقت صبحانه را حذف نمی‌کنم.", "skip = رد کردن/حذف کردن (وعده، جلسه)."),
  S("st-health-9", "سلامتی", "B1", "How do you deal with stress?", "با استرس چطور کنار می‌آیی؟", "I listen to music and go for a walk.", "موسیقی گوش می‌دهم و پیاده‌روی می‌روم.", "deal with = کنار آمدن/رسیدگی کردن."),
  S("st-health-10", "سلامتی", "A2", "Get well soon!", "زود خوب شو!", "Thank you! I'm already feeling better.", "ممنون! همین حالا هم بهترم.", "Get well soon آرزوی سلامتی برای بیمار است."),
  // ── فناوری ──
  S("st-tech-1", "فناوری", "A2", "What kind of phone do you have?", "چه گوشی‌ای داری؟", "An old one, but it still works fine.", "یک گوشی قدیمی، ولی هنوز خوب کار می‌کند.", "one جای اسم تکراری می‌نشیند: an old one."),
  S("st-tech-2", "فناوری", "B1", "Do you use social media a lot?", "زیاد از شبکه‌های اجتماعی استفاده می‌کنی؟", "Not really. I check it once a day.", "نه خیلی. روزی یک بار سر می‌زنم.", "Not really = نه واقعاً/نه خیلی (پاسخ نرم)."),
  S("st-tech-3", "فناوری", "A2", "Can you send me the file?", "می‌توانی فایل را برایم بفرستی؟", "Sure, I'll email it to you tonight.", "حتماً، امشب برایت ایمیل می‌کنم.", "email به‌عنوان فعل هم به کار می‌رود."),
  S("st-tech-4", "فناوری", "B1", "Have you tried turning it off and on again?", "خاموش و روشن کردنش را امتحان کردی؟", "Good idea! Let me try that.", "ایدهٔ خوبی است! بگذار امتحان کنم.", "try + ing = امتحان کردن یک راه‌حل."),
  S("st-tech-5", "فناوری", "B1", "Do you prefer texting or calling?", "پیام دادن را ترجیح می‌دهی یا زنگ زدن؟", "Texting. It's faster and less stressful.", "پیام دادن. سریع‌تر و کم‌استرس‌تر است.", "prefer + ing یا prefer + اسم."),
  S("st-tech-6", "فناوری", "A2", "Is there Wi-Fi here?", "اینجا وای‌فای هست؟", "Yes, it's free. The password is on the wall.", "بله، رایگان است. رمز روی دیوار نوشته شده.", "free هم «رایگان» است هم «آزاد»؛ اینجا رایگان."),
  S("st-tech-7", "فناوری", "B1", "My laptop is so slow these days.", "این روزها لپ‌تاپم خیلی کند است.", "Maybe it needs an update.", "شاید به‌روزرسانی لازم دارد.", "need + اسم یا need + to + فعل."),
  S("st-tech-8", "فناوری", "B1", "Do you shop online?", "آنلاین خرید می‌کنی؟", "Sometimes, but I check the reviews first.", "گاهی، ولی اول نظرها را می‌خوانم.", "reviews = نظرهای کاربران؛ check = بررسی کردن."),
  S("st-tech-9", "فناوری", "A2", "What app do you use to learn English?", "برای یادگیری انگلیسی از چه اپلیکیشنی استفاده می‌کنی؟", "This one! I practise ten minutes every day.", "همین! هر روز ده دقیقه تمرین می‌کنم.", "use + وسیله + to + هدف."),
  S("st-tech-10", "فناوری", "B1", "I spend too much time on my phone.", "وقت زیادی را با گوشی می‌گذرانم.", "Same here. I'm trying to cut down.", "من هم همین‌طور. دارم سعی می‌کنم کمترش کنم.", "cut down = کم کردن (عادت)؛ Same here = منم همین‌طور."),
];