import type { StudyTip } from "./study-tips";

export const TIP_FREELANCE = "🧑‍💻 فریلنسینگ، دورکاری و کار از خانه";
export const TIP_FITNESS = "🏋️ تناسب اندام، باشگاه و ورزش روزمره";
export const TIP_VOLUNTEER = "🤝 داوطلبی، کار خیر و مشارکت اجتماعی";
export const TIP_PHILOSOPHY = "🧠 فلسفه، منطق و تفکر انتقادی";

export const ROUND27_TIP_CATS = [TIP_FREELANCE, TIP_FITNESS, TIP_VOLUNTEER, TIP_PHILOSOPHY] as const;

/**
 * ۸۰ نکتهٔ تازه در چهار دستهٔ کاملاً جدید (هر دسته ۲۰ نکته) برای یادگیرندهٔ «صفر تا صد»:
 * فریلنسینگ و دورکاری، تناسب اندام، داوطلبی، و فلسفه و تفکر انتقادی.
 * هیچ دسته یا تیتری با ۱۱۳ دستهٔ قبلی هم‌پوشانی ندارد (بررسی‌شده با اسکریپت تطبیق).
 */
export const TIPS_ROUND27: StudyTip[] = [
  // ── 🧑‍💻 فریلنسینگ، دورکاری و کار از خانه ──
  { e: "🧑‍💻", cat: TIP_FREELANCE, t: "واژه‌های پایهٔ فریلنسینگ", d: "با واژه‌های پایه آشنا شو: freelance، client، project، rate. ستون گفتارِ فریلنسینگ همین‌هاست." },
  { e: "🏠", cat: TIP_FREELANCE, t: "دورکاری و کار از خانه", d: "واژه‌ها را بدان: remote، home office، schedule، focus. یک روزِ کاریِ دور را توصیف کن." },
  { e: "📝", cat: TIP_FREELANCE, t: "معرفی خدمات و پروفایل", d: "با واژه‌ها آشنا شو: service، skill، portfolio، biography. پروفایل کوتاهت را بنویس." },
  { e: "💰", cat: TIP_FREELANCE, t: "قیمت‌گذاری و نرخ ساعتی", d: "واژه‌ها را بدان: hourly rate، quote، estimate، invoice. برای یک پروژه قیمت بده." },
  { e: "📄", cat: TIP_FREELANCE, t: "قرارداد و شرایط کار", d: "با واژه‌ها آشنا شو: contract، scope، deadline، terms. مفاد کلیدی را بخوان." },
  { e: "📧", cat: TIP_FREELANCE, t: "پیشنهاد همکاری به مشتری", d: "واژه‌ها را بدان: proposal، pitch، follow up، agreement. یک ایمیل پیشنهاد بنویس." },
  { e: "🗓️", cat: TIP_FREELANCE, t: "مدیریت پروژه و زمان", d: "با واژه‌ها آشنا شو: milestone، timeline، task، priority. برنامهٔ یک پروژه را بچین." },
  { e: "🤝", cat: TIP_FREELANCE, t: "ارتباط با مشتری", d: "واژه‌ها را بدان: update، feedback، request، confirm. یک به‌روزرسانی مؤدب بنویس." },
  { e: "💳", cat: TIP_FREELANCE, t: "فاکتور و دریافت پول", d: "با واژه‌ها آشنا شو: invoice، payment، due date، transfer. یک فاکتور ساده بساز." },
  { e: "🧾", cat: TIP_FREELANCE, t: "مالیات، حسابداری و درآمد", d: "واژه‌ها را بدان: tax، income، expense، deduction. دربارهٔ مالیات بپرس." },
  { e: "🖥️", cat: TIP_FREELANCE, t: "ابزار و پلتفرم دورکاری", d: "با واژه‌ها آشنا شو: platform، meeting، screen share، chat. یک جلسهٔ آنلاین هماهنگ کن." },
  { e: "🧠", cat: TIP_FREELANCE, t: "بهره‌وری و مرز کار و خانه", d: "واژه‌ها را بدان: productivity، break، boundary، balance. یک برنامهٔ متعادل بگو." },
  { e: "⭐", cat: TIP_FREELANCE, t: "نظر مشتری و رتبه", d: "با واژه‌ها آشنا شو: review، rating، testimonial، referral. درخواست نظر مؤدبانه بنویس." },
  { e: "🔎", cat: TIP_FREELANCE, t: "یافتن پروژه و مشتری تازه", d: "واژه‌ها را بدان: lead، prospect، bid، advertise. یک راه جذب مشتری را بگو." },
  { e: "⬆️", cat: TIP_FREELANCE, t: "مذاکره و افزایش نرخ", d: "با واژه‌ها آشنا شو: negotiate، raise، value، justify. یک درخواست افزایش نرخ بنویس." },
  { e: "🧩", cat: TIP_FREELANCE, t: "حل اختلاف با مشتری", d: "واژه‌ها را بدان: dispute، revise، refund، resolve. یک حل‌وفصل مؤدب بنویس." },
  { e: "🌐", cat: TIP_FREELANCE, t: "کار برای مشتری بین‌المللی", d: "با واژه‌ها آشنا شو: time zone، culture، currency، contract. تفاوت‌های فرهنگی را بگو." },
  { e: "🧠", cat: TIP_FREELANCE, t: "اشتباه‌های رایج در ایمیل کاری", d: "از «I want you to…» نرم‌تر بگو «Could you please…»؛ لحنِ رسمی را در مکاتبه رعایت کن." },
  { e: "💬", cat: TIP_FREELANCE, t: "جمله‌های کاربردی فریلنسینگ", d: "عبارت بساز: «I'd be happy to help»، «Please find the invoice attached»، «Let me know if…»." },
  { e: "✍️", cat: TIP_FREELANCE, t: "نوشتن بیو و رزومهٔ حرفه‌ای", d: "یک بیوی کوتاه بنویس: تخصص، تجربه، نتیجه. فعل‌های قوی و عدد به کار ببر." },

  // ── 🏋️ تناسب اندام، باشگاه و ورزش روزمره ──
  { e: "🏋️", cat: TIP_FITNESS, t: "واژه‌های پایهٔ تناسب اندام", d: "با واژه‌های پایه آشنا شو: fitness، exercise، workout، muscle. ستون گفتارِ ورزش همین‌هاست." },
  { e: "🏃", cat: TIP_FITNESS, t: "ورزش هوازی و کاردیو", d: "واژه‌ها را بدان: cardio، running، stamina، endurance. یک تمرین هوازی را توصیف کن." },
  { e: "💪", cat: TIP_FITNESS, t: "تمرین با وزنه و مقاومت", d: "با واژه‌ها آشنا شو: weight، set، rep، strength. برنامهٔ تمرینت را بگو." },
  { e: "🧘", cat: TIP_FITNESS, t: "کشش، یوگا و انعطاف", d: "واژه‌ها را بدان: stretch، flexibility، posture، balance. یک حرکت کششی را توصیف کن." },
  { e: "🥗", cat: TIP_FITNESS, t: "تغذیه و رژیم سالم", d: "با واژه‌ها آشنا شو: diet، protein، calorie، portion. یک وعدهٔ سالم را بگو." },
  { e: "💧", cat: TIP_FITNESS, t: "آب، خواب و بازیابی", d: "واژه‌ها را بدان: hydrate، recovery، rest، sleep. یک عادت سالم را توصیف کن." },
  { e: "🎯", cat: TIP_FITNESS, t: "هدف‌گذاری ورزشی", d: "با واژه‌ها آشنا شو: goal، progress، consistency، routine. هدفت را مشخص کن." },
  { e: "📊", cat: TIP_FITNESS, t: "پیگیری پیشرفت ورزشی", d: "واژه‌ها را بدان: track، measure، record، improve. پیشرفتت را با عدد بگو." },
  { e: "🏟️", cat: TIP_FITNESS, t: "باشگاه و تجهیزات", d: "با واژه‌ها آشنا شو: gym، treadmill، dumbbell، equipment. باشگاهت را توصیف کن." },
  { e: "⏱️", cat: TIP_FITNESS, t: "تمرین تناوبی و زمان‌بندی", d: "واژه‌ها را بدان: interval، warm up، cool down، pace. یک تمرین تناوبی بچین." },
  { e: "🩹", cat: TIP_FITNESS, t: "پیشگیری از آسیب و درد", d: "با واژه‌ها آشنا شو: injury، strain، soreness، sprain. یک توصیهٔ ایمنی بگو." },
  { e: "🥇", cat: TIP_FITNESS, t: "انگیزه و عادت ورزشی", d: "واژه‌ها را بدان: motivate، habit، discipline، reward. راهکارِ حفظ انگیزه را بگو." },
  { e: "🧑‍🏫", cat: TIP_FITNESS, t: "مربی و کلاس ورزشی", d: "با واژه‌ها آشنا شو: coach، trainer، class، session. یک کلاس را رزرو کن." },
  { e: "🚴", cat: TIP_FITNESS, t: "ورزش‌های بیرونی و گروهی", d: "واژه‌ها را بدان: cycling، hiking، team sport، match. یک ورزش گروهی را توصیف کن." },
  { e: "⚖️", cat: TIP_FITNESS, t: "وزن، تناسب و سلامت", d: "با واژه‌ها آشنا شو: weight، BMI، shape، healthy. دربارهٔ تناسب بدنت بگو." },
  { e: "🧊", cat: TIP_FITNESS, t: "گرم کردن و سرد کردن", d: "واژه‌ها را بدان: warm up، stretch، cool down، breathe. ترتیب درست تمرین را بگو." },
  { e: "🧠", cat: TIP_FITNESS, t: "اشتباه‌های رایج در گفتن ورزش", d: "«do sport» در بریتانیایی و «play sports» در آمریکایی؛ فعل درست را در جمله به کار ببر." },
  { e: "💬", cat: TIP_FITNESS, t: "جمله‌های کاربردی باشگاه", d: "عبارت بساز: «How many reps؟»، «Can I join؟»، «I'm working on my…»." },
  { e: "📅", cat: TIP_FITNESS, t: "برنامهٔ هفتگی تمرین", d: "یک برنامهٔ هفت‌روزه بچین: ترکیب کاردیو، وزنه و استراحت را انگلیسی بنویس." },
  { e: "🩺", cat: TIP_FITNESS, t: "گفت‌وگو با پزشک دربارهٔ ورزش", d: "واژه‌ها را بدان: check-up، condition، advice، limit. یک پرسش سلامتی بساز." },

  // ── 🤝 داوطلبی، کار خیر و مشارکت اجتماعی ──
  { e: "🤝", cat: TIP_VOLUNTEER, t: "واژه‌های پایهٔ داوطلبی", d: "با واژه‌های پایه آشنا شو: volunteer، help، community، charity. ستون گفتارِ داوطلبی همین‌هاست." },
  { e: "❤️", cat: TIP_VOLUNTEER, t: "کار خیر و کمک مالی", d: "واژه‌ها را بدان: donate، fundraise، contribution، cause. یک کمپین خیر را توصیف کن." },
  { e: "🌱", cat: TIP_VOLUNTEER, t: "محیط زیست و پاک‌سازی", d: "با واژه‌ها آشنا شو: clean-up، recycle، plant، protect. یک فعالیت سبز را بگو." },
  { e: "🏘️", cat: TIP_VOLUNTEER, t: "مشارکت محله‌ای", d: "واژه‌ها را بدان: neighborhood، resident، council، meeting. یک طرح محله‌ای را پیشنهاد بده." },
  { e: "🧑‍🏫", cat: TIP_VOLUNTEER, t: "آموزش و تدریس داوطلبانه", d: "با واژه‌ها آشنا شو: tutor، mentor، teach، support. یک کلاس داوطلبانه را توصیف کن." },
  { e: "🍲", cat: TIP_VOLUNTEER, t: "کمک به نیازمندان", d: "واژه‌ها را بدان: shelter، food bank، donate، need. یک کارِ خیر را بگو." },
  { e: "🩸", cat: TIP_VOLUNTEER, t: "سلامت و اهدای خون", d: "با واژه‌ها آشنا شو: blood drive، donor، clinic، save. یک برنامهٔ اهدا را توضیح بده." },
  { e: "🎗️", cat: TIP_VOLUNTEER, t: "کارزار و آگاهی‌بخشی", d: "واژه‌ها را بدان: campaign، awareness، raise، event. یک کارزار را توصیف کن." },
  { e: "🧑‍⚖️", cat: TIP_VOLUNTEER, t: "حقوق، عدالت و دفاع", d: "با واژه‌ها آشنا شو: rights، justice، advocate، fair. دربارهٔ حقوق بگو." },
  { e: "👵", cat: TIP_VOLUNTEER, t: "کمک به سالمندان و کودکان", d: "واژه‌ها را بدان: elderly، orphan، care، visit. یک دیدار حمایتی را توصیف کن." },
  { e: "🌍", cat: TIP_VOLUNTEER, t: "داوطلبی بین‌المللی", d: "با واژه‌ها آشنا شو: NGO، aid، relief، mission. یک سازمان را معرفی کن." },
  { e: "🐾", cat: TIP_VOLUNTEER, t: "حمایت از حیوانات", d: "واژه‌ها را بدان: rescue، shelter، adopt، stray. یک پویش حمایت از حیوان بگو." },
  { e: "📣", cat: TIP_VOLUNTEER, t: "دعوت دیگران به همکاری", d: "با واژه‌ها آشنا شو: invite، join، sign up، together. یک دعوتنامهٔ داوطلبانه بنویس." },
  { e: "🧾", cat: TIP_VOLUNTEER, t: "سازمان، بودجه و شفافیت", d: "واژه‌ها را بدان: budget، fund، transparency، report. دربارهٔ هزینه‌ها بپرس." },
  { e: "🎓", cat: TIP_VOLUNTEER, t: "داوطلبی و مهارت‌آموزی", d: "با واژه‌ها آشنا شو: skill، experience، network، growth. از تجربهٔ داوطلبی بگو." },
  { e: "🕰️", cat: TIP_VOLUNTEER, t: "مدیریت زمان داوطلبی", d: "واژه‌ها را بدان: commitment، shift، schedule، balance. برنامه‌ات را توضیح بده." },
  { e: "🧠", cat: TIP_VOLUNTEER, t: "اشتباه‌های رایج در دعوت خیر", d: "به‌جای «You must help»، با «Would you like to join us؟» دعوت مؤدبانه کن." },
  { e: "💬", cat: TIP_VOLUNTEER, t: "جمله‌های کاربردی داوطلبی", d: "عبارت بساز: «How can I help؟»، «I'd like to volunteer»، «Where do I sign up؟»." },
  { e: "✍️", cat: TIP_VOLUNTEER, t: "نوشتن درخواست داوطلبی", d: "یک ایمیل کوتاه بنویس: انگیزه، مهارت، زمان آزاد. لحن گرم و مؤدب را تمرین کن." },
  { e: "🌟", cat: TIP_VOLUNTEER, t: "اثر اجتماعی و ثبت نتیجه", d: "واژه‌ها را بدان: impact، outcome، measure، change. یک نتیجهٔ مثبت را بگو." },

  // ── 🧠 فلسفه، منطق و تفکر انتقادی ──
  { e: "🧠", cat: TIP_PHILOSOPHY, t: "واژه‌های پایهٔ فلسفه", d: "با واژه‌های پایه آشنا شو: idea، truth، reason، mind. ستون گفتارِ فلسفی همین‌هاست." },
  { e: "🤔", cat: TIP_PHILOSOPHY, t: "پرسش‌های فلسفی کلیدی", d: "واژه‌ها را بدان: why، meaning، existence، knowledge. یک پرسش بنیادی را بپرس." },
  { e: "⚖️", cat: TIP_PHILOSOPHY, t: "اخلاق و درست و نادرست", d: "با واژه‌ها آشنا شو: ethics، moral، right، duty. دربارهٔ یک دوراهی اخلاقی بگو." },
  { e: "🔎", cat: TIP_PHILOSOPHY, t: "منطق و استدلال", d: "واژه‌ها را بدان: logic، argument، premise، conclusion. یک استدلال ساده بساز." },
  { e: "🚫", cat: TIP_PHILOSOPHY, t: "مغالطه و خطای فکری", d: "با واژه‌ها آشنا شو: fallacy، bias، assumption، proof. یک مغالطه را تشخیص بده." },
  { e: "🔦", cat: TIP_PHILOSOPHY, t: "معرفت‌شناسی و دانش", d: "واژه‌ها را بدان: knowledge، belief، evidence، doubt. از یقین و شک بگو." },
  { e: "🆔", cat: TIP_PHILOSOPHY, t: "هویت و خود", d: "با واژه‌ها آشنا شو: identity، self، consciousness، being. هویتت را توصیف کن." },
  { e: "🕊️", cat: TIP_PHILOSOPHY, t: "آزادی و مسئولیت", d: "واژه‌ها را بدان: freedom، choice، responsibility، will. دربارهٔ انتخاب بگو." },
  { e: "🏛️", cat: TIP_PHILOSOPHY, t: "فیلسوفان و مکتب‌ها", d: "با واژه‌ها آشنا شو: Socrates، Plato، Stoic، school. یک مکتب را معرفی کن." },
  { e: "❓", cat: TIP_PHILOSOPHY, t: "پرسیدن و زیر سؤال بردن", d: "واژه‌ها را بدان: question، challenge، examine، reflect. یک باور را بازبینی کن." },
  { e: "🔗", cat: TIP_PHILOSOPHY, t: "علت و معلول", d: "با واژه‌ها آشنا شو: cause، effect، reason، consequence. یک رابطهٔ سببی بگو." },
  { e: "🧩", cat: TIP_PHILOSOPHY, t: "پارادوکس و تناقض", d: "واژه‌ها را بدان: paradox، contradiction، dilemma، tension. یک پارادوکس را توضیح بده." },
  { e: "💭", cat: TIP_PHILOSOPHY, t: "ذهن، آگاهی و تفکر", d: "با واژه‌ها آشنا شو: thought، mind، consciousness، perceive. دربارهٔ آگاهی بگو." },
  { e: "🌐", cat: TIP_PHILOSOPHY, t: "حقیقت و نسبیت", d: "واژه‌ها را بدان: truth، objective، subjective، perspective. دو دیدگاه را مقایسه کن." },
  { e: "⚖️", cat: TIP_PHILOSOPHY, t: "عدالت و برابری", d: "با واژه‌ها آشنا شو: justice، equality، fairness، law. دربارهٔ عدالت بحث کن." },
  { e: "🎯", cat: TIP_PHILOSOPHY, t: "معنای زندگی و هدف", d: "واژه‌ها را بدان: purpose، meaning، value، fulfillment. هدفت را فلسفی بگو." },
  { e: "🧠", cat: TIP_PHILOSOPHY, t: "اشتباه‌های رایج در بحث منطقی", d: "بین «fact» (واقعیت) و «opinion» (نظر) فرق بگذار؛ ادعا را با دلیل جدا بیان کن." },
  { e: "💬", cat: TIP_PHILOSOPHY, t: "جمله‌های کاربردی بحث فلسفی", d: "عبارت بساز: «I'd argue that…»، «What's your reasoning؟»، «That doesn't follow»." },
  { e: "✍️", cat: TIP_PHILOSOPHY, t: "نوشتن پاراگراف استدلالی", d: "یک پاراگراف بنویس: ادعا، دلیل، مثال، نتیجه. ساختار استدلال را تمرین کن." },
  { e: "🌟", cat: TIP_PHILOSOPHY, t: "تفکر انتقادی در زندگی روزمره", d: "واژه‌ها را بدان: analyze، evaluate، question، decide. یک تصمیم را با دلیل بسنج." },
];
