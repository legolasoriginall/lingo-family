import type { PhrasalVerb } from "./phrasal-verbs";

const P = (
  en: string, fa: string, meaning: string, exEn: string, exFa: string,
  emoji: string, level: PhrasalVerb["level"],
): PhrasalVerb => ({ en, fa, meaning, exEn, exFa, emoji, level, base: en.split(" ")[0] });

/** ۳۲ فعل عبارتی تازه — مکمل ۱۲۸ فعل فعلی. */
export const PHRASAL_VERBS_MORE: PhrasalVerb[] = [
  P("ask for", "درخواست کردن", "to request something", "She asked for a glass of water.", "او یک لیوان آب خواست.", "🗣️", "پایه"),
  P("ask around", "از این و آن پرسیدن", "to ask many people", "I asked around, but nobody knew the answer.", "از این و آن پرسیدم، ولی هیچ‌کس جواب را نمی‌دانست.", "🧐", "متوسط"),
  P("back up", "پشتیبان گرفتن", "to make a copy for safety", "Back up your photos every week.", "هر هفته از عکس‌هایت پشتیبان بگیر.", "💾", "متوسط"),
  P("blow up", "منفجر شدن؛ باد کردن", "to explode or fill with air", "The balloon blew up with a loud bang.", "بادکنک با صدای بلندی ترکید.", "💥", "متوسط"),
  P("bring down", "پایین آوردن", "to lower something", "Please bring down the price a little.", "لطفاً قیمت را کمی پایین بیاور.", "⬇️", "متوسط"),
  P("brush up on", "معلومات را تازه کردن", "to practise a skill again", "I need to brush up on my English before the trip.", "قبل از سفر باید انگلیسی‌ام را تازه کنم.", "🪥", "متوسط"),
  P("build up", "تقویت کردن؛ ساختن", "to increase gradually", "Reading every day builds up your vocabulary.", "خواندن هر روز واژه‌هایت را تقویت می‌کند.", "🧱", "متوسط"),
  P("cheer up", "روحیه دادن", "to make someone happier", "The good news cheered us up.", "خبر خوب به ما روحیه داد.", "😊", "پایه"),
  P("come down with", "بیمار شدن", "to become ill", "He came down with a cold on Monday.", "دوشنبه سرما خورد.", "🤒", "متوسط"),
  P("cut back on", "کم کردن مصرف", "to reduce something", "We should cut back on sweets.", "باید شیرینی را کم کنیم.", "📉", "متوسط"),
  P("die down", "فروکش کردن", "to become weaker", "The wind died down at night.", "باد شب فروکش کرد.", "🌬️", "پیشرفته"),
  P("dress up", "لباس رسمی پوشیدن", "to wear nice clothes", "We dressed up for the wedding.", "برای عروسی لباس رسمی پوشیدیم.", "👗", "پایه"),
  P("eat out", "بیرون غذا خوردن", "to eat at a restaurant", "We eat out once a month.", "ماهی یک‌بار بیرون غذا می‌خوریم.", "🍽️", "پایه"),
  P("fill out", "پر کردن فرم", "to complete a form", "Please fill out this form.", "لطفاً این فرم را پر کنید.", "📝", "متوسط"),
  P("get by", "با کم ساختن", "to manage with little", "We can get by with one car.", "می‌توانیم با یک ماشین بسازیم.", "🪙", "پیشرفته"),
  P("get through", "تمام کردن؛ رد شدن", "to finish or pass", "I got through all my homework.", "همهٔ تکالیفم را تمام کردم.", "🚪", "متوسط"),
  P("go along with", "موافقت کردن", "to agree with a plan", "I'll go along with your idea.", "با ایدهٔ تو موافقت می‌کنم.", "🤝", "متوسط"),
  P("grow apart", "از هم دور شدن", "to become less close", "Old friends sometimes grow apart.", "دوستان قدیمی گاهی از هم دور می‌شوند.", "💔", "پیشرفته"),
  P("head for", "به سمت رفتن", "to move towards", "We headed for the beach.", "به سمت ساحل رفتیم.", "➡️", "متوسط"),
  P("hold onto", "محکم نگه داشتن", "to keep holding", "Hold onto my hand in the crowd.", "در شلوغی دستم را محکم نگه دار.", "✊", "متوسط"),
  P("knock on", "در زدن", "to hit a door", "Someone knocked on the door.", "کسی در زد.", "🚪", "پایه"),
  P("lay off", "اخراج کردن", "to dismiss workers", "The factory laid off ten workers.", "کارخانه ده کارگر را اخراج کرد.", "📤", "پیشرفته"),
  P("let down", "ناامید کردن", "to disappoint someone", "Don't let your team down.", "تیمت را ناامید نکن.", "😞", "متوسط"),
  P("log in", "وارد شدن", "to enter a system", "Log in with your password.", "با گذرواژه‌ات وارد شو.", "🔑", "پایه"),
  P("log out", "خارج شدن", "to leave a system", "Always log out after using the computer.", "بعد از استفاده از رایانه همیشه خارج شو.", "🚪", "پایه"),
  P("look around", "اطراف را نگاه کردن", "to look at the place", "Let's look around the shop first.", "بیا اول اطراف مغازه را نگاه کنیم.", "👀", "پایه"),
  P("make up for", "جبران کردن", "to compensate for", "I'll make up for lost time.", "زمان از دست رفته را جبران می‌کنم.", "⚖️", "متوسط"),
  P("mix up", "اشتباه گرفتن", "to confuse two things", "I mixed up the two names.", "دو اسم را با هم اشتباه گرفتم.", "🔀", "متوسط"),
  P("pack up", "وسایل را بستن", "to put things in bags", "We packed up and left early.", "وسایل را بستیم و زود رفتیم.", "🎒", "متوسط"),
  P("pass up", "رد کردن فرصت", "to refuse an opportunity", "Never pass up a chance to learn.", "هرگز فرصت یادگیری را رد نکن.", "🙅", "پیشرفته"),
  P("sign up", "ثبت‌نام کردن", "to register", "I signed up for the art class.", "در کلاس نقاشی ثبت‌نام کردم.", "✍️", "پایه"),
  P("stay up", "بیدار ماندن", "to not go to bed", "Don't stay up too late.", "زیاد دیر بیدار نمان.", "🌙", "پایه"),
];
