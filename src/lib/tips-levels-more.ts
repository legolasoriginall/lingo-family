import type { StudyTip } from "./study-tips";
import { TIP_PHONICS, TIP_A1, TIP_A2, TIP_B1, TIP_B2, TIP_C1C2 } from "./tips-level-cats";

/** ۳۰ نکتهٔ سطحی تازه (۵ در هر دسته) — مکمل ۹۰ نکتهٔ سطحی فعلی؛ هر سطح ۲۰ نکته می‌شود. */
export const TIPS_LEVELS_MORE: StudyTip[] = [
  // ───────────── 🔤 فونیکس و املا از صفر ─────────────
  { e: "🔤", cat: TIP_PHONICS, t: "دو حرف، یک صدا: ش، چ، ذ، ث", d: "sh (shoe)، ch (chair)، th (this/think) و ph (phone) را یک صدا بخوان، نه دو حرف جدا. هر ترکیب را با سه کلمه تمرین کن: ship, shop, fish." },
  { e: "🔠", cat: TIP_PHONICS, t: "ترکیب oo دو صدای متفاوت دارد", d: "در book، good، look صدای کوتاه /ʊ/ و در food، moon، school صدای بلند /uː/ می‌دهد. این جفت را با هم مقایسه کن تا گوشت فرق را بگیرد." },
  { e: "🧭", cat: TIP_PHONICS, t: "کلمه را از آخر بخوان", d: "برای خواندن کلمه‌های بلند، از آخر شروع کن: com-pu-ter، in-for-ma-tion. هجای آخر را پیدا کن، بعد به عقب برگرد؛ کلمهٔ ناشناخته آسان‌تر شکسته می‌شود." },
  { e: "📌", cat: TIP_PHONICS, t: "پایانه‌های -tion، -sion و -tion را بشناس", d: "این پسوندها همیشه «شِن» خوانده می‌شوند: station, nation, television. با شنیدن این پایان‌ها می‌فهمی اسم است، حتی اگر معنی‌اش را نشناسی." },
  { e: "🖊️", cat: TIP_PHONICS, t: "از روی نوشتهٔ خودت دیکته بگیر", d: "یک جملهٔ کوتاه بنویس، بعد از یک هفته همان را از روی فایل صوتی بنویس و مقایسه کن. غلط‌های املایی‌ات دقیقاً همان‌جا لو می‌روند." },

  // ───────────── 🌱 نکته‌های سطح A1 ─────────────
  { e: "🌱", cat: TIP_A1, t: "با «There is / There are» اتاقت را توصیف کن", d: "There is a desk in my room. / There are two chairs. هر روز یک اتاق یا محل را با این ساختار بگو تا وجود چیزها را جا بیندازی." },
  { e: "🌱", cat: TIP_A1, t: "با «I like / I don't like» سلیقه‌ات را بگو", d: "I like tea. I don't like coffee. پنج چیز را با like و پنج چیز را با don't like بگو. این دو ساختار ستون مکالمهٔ ساده‌اند." },
  { e: "🌱", cat: TIP_A1, t: "اسم و شغل را با a/an معرفی کن", d: "I am a student. She is a teacher. He is an engineer. قبل از شغل و ملیت همیشه a/an بیاور و آن را در هر معرفی تکرار کن." },
  { e: "🌱", cat: TIP_A1, t: "با «What is this?» از خودت بپرس", d: "به اطرافت نگاه کن و از خودت بپرس What is this? و جواب بده It's a window. ده بار در روز این بازی دو جمله‌ای را انجام بده." },
  { e: "🌱", cat: TIP_A1, t: "پنج فعل روزمره را با «I» بگو", d: "I eat, I sleep, I go, I come, I work. پنج فعل را با I تمرین کن و بعد با She و He و s سوم شخص تکرار کن: She eats, He sleeps." },

  // ───────────── 🌿 نکته‌های سطح A2 ─────────────
  { e: "🌿", cat: TIP_A2, t: "سؤال گذشته را با «Did you…» بساز", d: "Did you go to the park? Did you see him? هر جملهٔ خبری گذشته را یک بار به سؤال تبدیل کن؛ این تمرین، ساختار گذشته را قفل می‌کند." },
  { e: "🌿", cat: TIP_A2, t: "با «going to» دربارهٔ آخر هفته حرف بزن", d: "I'm going to visit my uncle on Friday. سه برنامهٔ واقعی این هفته را با going to بگو و ساعت و روز را هم اضافه کن." },
  { e: "🌿", cat: TIP_A2, t: "با «too / very» صفت را شدت بده", d: "It's very hot today. The tea is too hot. very یعنی خیلی، too یعنی بیش از حد؛ یک بار هر کدام را در جملهٔ واقعی به کار ببر." },
  { e: "🌿", cat: TIP_A2, t: "با «because» دلیل بیاور", d: "I'm tired because I worked all day. هر نظر یا جمله‌ای که می‌گویی، یک دلیل هم اضافه کن؛ because جمله را از یک‌کلمه‌ای نجات می‌دهد." },
  { e: "🌿", cat: TIP_A2, t: "حرف اضافهٔ زمان را با سه ستون تمرین کن", d: "at 7, on Monday, in July را روی یک کاغذ در سه ستون بنویس و هر روز یک جمله با هر ستون بساز." },

  // ───────────── 🚀 نکته‌های سطح B1 ─────────────
  { e: "🚀", cat: TIP_B1, t: "با «would» مؤدبانه درخواست کن", d: "Would you like some tea? / Would you help me? به‌جای Do you want… از Would you like… استفاده کن تا لحن حرفه‌ای‌تر شود." },
  { e: "🚀", cat: TIP_B1, t: "با «might / may» احتمال بده", d: "It might rain tomorrow. She may come later. سه پیش‌بینی واقعی این هفته را با might یا may بگو؛ این دو فعل احتمال را نرم می‌کنند." },
  { e: "🚀", cat: TIP_B1, t: "با «so … that» نتیجه را نشان بده", d: "It was so cold that we stayed home. سه جمله بساز که در آن‌ها صفت باعث یک نتیجهٔ مشخص شود؛ این ساختار نوشتارت را روان‌تر می‌کند." },
  { e: "🚀", cat: TIP_B1, t: "گزارش کوتاه را با «First, then, finally» بگو", d: "First, we went to the market. Then we had lunch. Finally we went home. یک رویداد واقعی را در سه جمله با این سه نشانگر بگو." },
  { e: "🚀", cat: TIP_B1, t: "با «used to» از گذشته‌ات بگو", d: "I used to play football. She used to live in Tehran. سه عادت قدیمی‌ات را با used to بگو و با حال (now) مقایسه کن." },

  // ───────────── 🏆 نکته‌های سطح B2 ─────────────
  { e: "🏆", cat: TIP_B2, t: "با «although / despite» تضاد را بنویس", d: "Although it was raining, we went out. Despite the rain, we went out. هر دو یک معنی دارند ولی بعد از although جمله و بعد از despite اسم می‌آید." },
  { e: "🏆", cat: TIP_B2, t: "با «not only … but also» تأکید کن", d: "She not only speaks English but also teaches it. یک دستاورد را با این ساختار دو برابر کن و در نوشته‌ات به کار ببر." },
  { e: "🏆", cat: TIP_B2, t: "با «have something done» خدمات را بگو", d: "I had my hair cut. We had the car repaired. سه کاری که دیگری برایت انجام داده را با این ساختار بگو." },
  { e: "🏆", cat: TIP_B2, t: "با «by the time» دو زمان را به هم بدوز", d: "By the time we arrived, the film had started. دو رویداد را با این ساختار به هم وصل کن تا حال کاملِ گذشته در ذهنت جا بیفتد." },
  { e: "🏆", cat: TIP_B2, t: "با «It's said that…» نقل قول غیرشخصی بساز", d: "It is said that the castle is haunted. People say that… را به این شکل رسمی‌تر بازنویسی کن؛ این ساختار در نوشتار آکادمیک پرکاربرد است." },

  // ───────────── 👑 نکته‌های سطح C1 و C2 ─────────────
  { e: "👑", cat: TIP_C1C2, t: "با «inversion» جمله را تأکیددار کن", d: "Never have I seen such a crowd. Not only did she agree, but she also paid. وارونگی را در جمله‌های منفی آغازین تمرین کن." },
  { e: "👑", cat: TIP_C1C2, t: "با «nominalisation» متن را فشرده کن", d: "He failed the exam and felt bad → His failure in the exam left him feeling bad. جمله را اسم‌محور بازنویسی کن تا لحن رسمی‌تر شود." },
  { e: "👑", cat: TIP_C1C2, t: "با «hedging» ادعا را نرم کن", d: "It tends to suggest… / This may indicate that… در متن‌های آکادمیک، ادعای قطعی را با این عبارت‌ها نرم کن." },
  { e: "👑", cat: TIP_C1C2, t: "با «discourse markers» متن را بباف", d: "That said، to be fair، in other words، on the contrary را در یک پاراگراف واقعی به کار ببر و نقش هر کدام را بنویس." },
  { e: "👑", cat: TIP_C1C2, t: "با «ellipsis» گفتار را طبیعی کن", d: "She asked me to come, but I didn't want to. به‌جای تکرار فعل، از حذف استفاده کن تا گفتارت کوتاه و بومی شود." },
];
