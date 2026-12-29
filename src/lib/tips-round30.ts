import type { StudyTip } from "./study-tips";

export const TIP_EVENT = "🎪 رویداد، نمایشگاه و کنفرانس";
export const TIP_MUSEUM = "🏛️ موزه، باستان‌شناسی و میراث فرهنگی";
export const TIP_PHARMACY = "💊 داروخانه، دارو و درمان خانگی";
export const TIP_GROOMING = "🚿 بهداشت، آرایشگاه و مراقبت شخصی";

export const ROUND30_TIP_CATS = [TIP_EVENT, TIP_MUSEUM, TIP_PHARMACY, TIP_GROOMING] as const;

/**
 * ۸۰ نکتهٔ تازه در چهار دستهٔ کاملاً جدید (هر دسته ۲۰ نکته) برای یادگیرندهٔ «صفر تا صد»:
 * رویداد و کنفرانس، موزه و میراث فرهنگی، داروخانه و درمان خانگی، و بهداشت و مراقبت شخصی.
 * هیچ دسته یا تیتری با ۱۲۵ دستهٔ قبلی هم‌پوشانی ندارد (بررسی‌شده با اسکریپت دسته‌بندی).
 */
export const TIPS_ROUND30: StudyTip[] = [
  // ── 🎪 رویداد، نمایشگاه و کنفرانس ──
  { e: "🎪", cat: TIP_EVENT, t: "واژه‌های پایهٔ رویداد", d: "با واژه‌ها آشنا شو: event، venue، schedule، attend. یک رویداد را توصیف کن." },
  { e: "🎟️", cat: TIP_EVENT, t: "ثبت‌نام و بلیت رویداد", d: "واژه‌ها: register، badge، pass، entry. برای یک رویداد ثبت‌نام کن." },
  { e: "🏬", cat: TIP_EVENT, t: "نمایشگاه و غرفه", d: "واژه‌ها: exhibition، booth، stand، fair. یک غرفه را توصیف کن." },
  { e: "🎤", cat: TIP_EVENT, t: "کنفرانس و سخنران", d: "واژه‌ها: conference، speaker، keynote، session. یک سخنرانی را معرفی کن." },
  { e: "👨‍🏫", cat: TIP_EVENT, t: "کارگاه و سمینار", d: "واژه‌ها: workshop، seminar، hands-on، attendee. یک کارگاه را توضیح بده." },
  { e: "🤝", cat: TIP_EVENT, t: "شبکه‌سازی در رویداد", d: "واژه‌ها: network، contact، business card، introduce. خودت را به کسی معرفی کن." },
  { e: "🗓️", cat: TIP_EVENT, t: "برنامهٔ زمانی رویداد", d: "واژه‌ها: agenda، timetable، break، slot. برنامهٔ یک روز را بگو." },
  { e: "🏛️", cat: TIP_EVENT, t: "مکان و دسترسی رویداد", d: "واژه‌ها: hall، entrance، parking، shuttle. مسیر رسیدن را توضیح بده." },
  { e: "🙋", cat: TIP_EVENT, t: "میزبان و پذیرش", d: "واژه‌ها: host، welcome desk، greet، guide. مهمان را خوش‌آمد بگو." },
  { e: "☕", cat: TIP_EVENT, t: "پذیرایی رویداد", d: "واژه‌ها: catering، buffet، refreshments، coffee break. پذیرایی را توصیف کن." },
  { e: "📢", cat: TIP_EVENT, t: "اعلام و اطلاع‌رسانی", d: "واژه‌ها: announce، notice، update، broadcast. یک اطلاعیه را بنویس." },
  { e: "❓", cat: TIP_EVENT, t: "پرسش و پاسخ", d: "واژه‌ها: Q and A، panel، moderator، audience. یک پرسش از سخنران بپرس." },
  { e: "🏆", cat: TIP_EVENT, t: "جوایز و اختتامیه", d: "واژه‌ها: award، ceremony، closing، honorable mention. مراسم پایانی را توصیف کن." },
  { e: "📈", cat: TIP_EVENT, t: "مذاکره در نمایشگاه", d: "واژه‌ها: negotiate، deal، offer، prospect. یک مذاکرهٔ کوتاه را بگو." },
  { e: "💻", cat: TIP_EVENT, t: "رویداد آنلاین", d: "واژه‌ها: webinar، stream، join، mute. یک وبینار را توصیف کن." },
  { e: "🖼️", cat: TIP_EVENT, t: "غرفه‌آرایی و ارائه", d: "واژه‌ها: display، poster، brochure، demo. محصولت را معرفی کن." },
  { e: "📝", cat: TIP_EVENT, t: "ثبت بازخورد رویداد", d: "واژه‌ها: feedback، survey، rating، comment. یک نظرسنجی را پر کن." },
  { e: "🔄", cat: TIP_EVENT, t: "لغو و تغییر برنامه", d: "واژه‌ها: cancel، postpone، reschedule، refund. یک تغییر را اطلاع بده." },
  { e: "🧑‍🤝‍🧑", cat: TIP_EVENT, t: "هماهنگی تیم رویداد", d: "واژه‌ها: coordinate، volunteer، task، shift. وظیفه‌ها را تقسیم کن." },
  { e: "📄", cat: TIP_EVENT, t: "گزارش پایان رویداد", d: "واژه‌ها: summary، leads، outcome، follow up. یک گزارش کوتاه بنویس." },

  // ── 🏛️ موزه، باستان‌شناسی و میراث فرهنگی ──
  { e: "🏛️", cat: TIP_MUSEUM, t: "واژه‌های پایهٔ موزه", d: "با واژه‌ها آشنا شو: museum، exhibit، gallery، artifact. یک بازدید را توصیف کن." },
  { e: "⛏️", cat: TIP_MUSEUM, t: "باستان‌شناسی و کاوش", d: "واژه‌ها: archaeology، dig، excavate، site. یک کاوش را توصیف کن." },
  { e: "🏺", cat: TIP_MUSEUM, t: "اشیای باستانی", d: "واژه‌ها: relic، pottery، coin، ornament. یک شیء را معرفی کن." },
  { e: "👑", cat: TIP_MUSEUM, t: "تمدن‌های کهن", d: "واژه‌ها: ancient، civilization، empire، dynasty. یک تمدن را توصیف کن." },
  { e: "📜", cat: TIP_MUSEUM, t: "سنگ‌نوشته و خط کهن", d: "واژه‌ها: inscription، script، hieroglyph، tablet. یک سنگ‌نوشته را توصیف کن." },
  { e: "📅", cat: TIP_MUSEUM, t: "طبقه‌بندی و تاریخ‌گذاری", d: "واژه‌ها: classify، period، era، carbon dating. یک دوره را تعیین کن." },
  { e: "🛠️", cat: TIP_MUSEUM, t: "حفاظت و مرمت", d: "واژه‌ها: preserve، restore، conservation، fragile. مرمت یک اثر را توضیح بده." },
  { e: "🎧", cat: TIP_MUSEUM, t: "راهنمای موزه", d: "واژه‌ها: tour، audio guide، label، route. یک راهنمای بازدید بساز." },
  { e: "🚶", cat: TIP_MUSEUM, t: "بازدید و آداب موزه", d: "واژه‌ها: visitor، no touching، quiet، flash off. قوانین بازدید را بگو." },
  { e: "💎", cat: TIP_MUSEUM, t: "گنجینه و مجموعه", d: "واژه‌ها: collection، treasure، curator، donation. یک مجموعه را معرفی کن." },
  { e: "🌊", cat: TIP_MUSEUM, t: "کاوش زیر آب", d: "واژه‌ها: wreck، shipwreck، underwater، salvage. یک کشتی غرق‌شده را توصیف کن." },
  { e: "🏅", cat: TIP_MUSEUM, t: "میراث جهانی", d: "واژه‌ها: heritage، UNESCO، listed، monument. یک اثر ثبت‌شده را معرفی کن." },
  { e: "🏯", cat: TIP_MUSEUM, t: "ساختمان تاریخی", d: "واژه‌ها: temple، palace، ruin، fortress. یک بنای تاریخی را توصیف کن." },
  { e: "🪙", cat: TIP_MUSEUM, t: "سکه و مهر", d: "واژه‌ها: coin، seal، mint، currency. یک سکهٔ قدیمی را توصیف کن." },
  { e: "⚰️", cat: TIP_MUSEUM, t: "آرامگاه و بقایا", d: "واژه‌ها: mummy، tomb، burial، remains. یک آرامگاه را توصیف کن." },
  { e: "🪨", cat: TIP_MUSEUM, t: "ابزار سنگی و فلزی", d: "واژه‌ها: tool، bronze، iron age، weapon. یک ابزار کهن را توصیف کن." },
  { e: "🎨", cat: TIP_MUSEUM, t: "نگارخانهٔ هنری", d: "واژه‌ها: painting، sculpture، canvas، curate. یک اثر هنری را توصیف کن." },
  { e: "🔍", cat: TIP_MUSEUM, t: "کشف و اعلام اثر", d: "واژه‌ها: discover، uncover، unveil، find. یک کشف را گزارش کن." },
  { e: "🚫", cat: TIP_MUSEUM, t: "قاچاق و جعل آثار", d: "واژه‌ها: smuggle، loot، forgery، repatriate. از قاچاق اثر بگو." },
  { e: "📋", cat: TIP_MUSEUM, t: "پژوهش میدانی", d: "واژه‌ها: fieldwork، document، record، survey. یک پژوهش را توصیف کن." },

  // ── 💊 داروخانه، دارو و درمان خانگی ──
  { e: "💊", cat: TIP_PHARMACY, t: "واژه‌های پایهٔ داروخانه", d: "با واژه‌ها آشنا شو: pharmacy، medicine، drug، dose. داروخانه را توصیف کن." },
  { e: "📝", cat: TIP_PHARMACY, t: "نسخه و دارو", d: "واژه‌ها: prescription، refill، generic، brand. نسخه‌ات را توضیح بده." },
  { e: "💊", cat: TIP_PHARMACY, t: "انواع دارو", d: "واژه‌ها: tablet، capsule، syrup، ointment. یک دارو را توصیف کن." },
  { e: "⏰", cat: TIP_PHARMACY, t: "دوز و زمان مصرف", d: "واژه‌ها: dosage، twice a day، with food، before bed. برنامهٔ مصرف را بگو." },
  { e: "⚠️", cat: TIP_PHARMACY, t: "عوارض جانبی", d: "واژه‌ها: side effect، drowsy، nausea، allergy. یک عارضه را بگو." },
  { e: "🤒", cat: TIP_PHARMACY, t: "بیماری‌های ساده", d: "واژه‌ها: cold، flu، fever، cough. علائم سرماخوردگی را بگو." },
  { e: "🍯", cat: TIP_PHARMACY, t: "درمان خانگی", d: "واژه‌ها: remedy، honey، rest، hydrate. یک درمان خانگی را توضیح بده." },
  { e: "💊", cat: TIP_PHARMACY, t: "مسکن و ضد درد", d: "واژه‌ها: painkiller، relieve، ache، dose. یک مسکن را توصیف کن." },
  { e: "🦠", cat: TIP_PHARMACY, t: "آنتی‌بیوتیک و عفونت", d: "واژه‌ها: antibiotic، infection، bacteria، course. عفونت را توضیح بده." },
  { e: "🍊", cat: TIP_PHARMACY, t: "ویتامین و مکمل", d: "واژه‌ها: vitamin، supplement، mineral، boost. یک مکمل را معرفی کن." },
  { e: "🤧", cat: TIP_PHARMACY, t: "آلرژی و حساسیت", d: "واژه‌ها: antihistamine، rash، sneeze، trigger. آلرژی‌ات را توضیح بده." },
  { e: "🩺", cat: TIP_PHARMACY, t: "مراجعه به پزشک", d: "واژه‌ها: appointment، symptom، diagnose، refer. یک ویزیت را توصیف کن." },
  { e: "🩹", cat: TIP_PHARMACY, t: "زخم و پانسمان", d: "واژه‌ها: bandage، wound، antiseptic، gauze. یک زخم را توصیف کن." },
  { e: "🌡️", cat: TIP_PHARMACY, t: "تب و اندازه‌گیری", d: "واژه‌ها: thermometer، temperature، measure، normal. تب را توضیح بده." },
  { e: "📦", cat: TIP_PHARMACY, t: "نگهداری دارو", d: "واژه‌ها: store، expire، cool place، label. نگهداری دارو را توضیح بده." },
  { e: "🧑‍⚕️", cat: TIP_PHARMACY, t: "مشاورهٔ دارویی", d: "واژه‌ها: pharmacist، advice، interaction، warning. از داروساز بپرس." },
  { e: "💉", cat: TIP_PHARMACY, t: "واکسن و پیشگیری", d: "واژه‌ها: vaccine، immune، prevention، booster. واکسیناسیون را توضیح بده." },
  { e: "🫄", cat: TIP_PHARMACY, t: "سلامت گوارش", d: "واژه‌ها: digestion، stomach، indigestion، fiber. ناراحتی گوارش را بگو." },
  { e: "😴", cat: TIP_PHARMACY, t: "خواب و آرام‌بخش", d: "واژه‌ها: insomnia، relax، herbal، melatonin. مشکل خواب را توضیح بده." },
  { e: "🧾", cat: TIP_PHARMACY, t: "بیمه و هزینهٔ دارو", d: "واژه‌ها: insurance، cover، cost، claim. هزینهٔ دارو را توضیح بده." },

  // ── 🚿 بهداشت، آرایشگاه و مراقبت شخصی ──
  { e: "🧼", cat: TIP_GROOMING, t: "واژه‌های پایهٔ بهداشت", d: "با واژه‌ها آشنا شو: hygiene، clean، soap، towel. روتین بهداشتت را بگو." },
  { e: "💇", cat: TIP_GROOMING, t: "آرایشگاه مو", d: "واژه‌ها: haircut، barber، trim، style. مدل موی دلخواهت را توصیف کن." },
  { e: "🧴", cat: TIP_GROOMING, t: "مراقبت از پوست", d: "واژه‌ها: skincare، moisturizer، sunscreen، cleanser. روتین پوستت را بگو." },
  { e: "🦷", cat: TIP_GROOMING, t: "مسواک و دندان", d: "واژه‌ها: toothbrush، toothpaste، floss، dentist. عادت دندانی را توصیف کن." },
  { e: "🚿", cat: TIP_GROOMING, t: "حمام و بدن", d: "واژه‌ها: shampoo، body wash، scrub، shower. حمام روزانه را توصیف کن." },
  { e: "🌸", cat: TIP_GROOMING, t: "عطر و بوی خوش", d: "واژه‌ها: perfume، deodorant، scent، fresh. یک عطر را توصیف کن." },
  { e: "🪒", cat: TIP_GROOMING, t: "پیرایش و اصلاح", d: "واژه‌ها: shave، razor، beard، trimmer. یک اصلاح را توصیف کن." },
  { e: "💅", cat: TIP_GROOMING, t: "ناخن و دست‌ها", d: "واژه‌ها: nail، manicure، file، cuticle. مراقبت ناخن را توضیح بده." },
  { e: "📆", cat: TIP_GROOMING, t: "روتین روزانهٔ مراقبت", d: "واژه‌ها: routine، apply، morning، night. روتین صبح را بگو." },
  { e: "💆", cat: TIP_GROOMING, t: "سالن زیبایی و اسپا", d: "واژه‌ها: salon، spa، treatment، appointment. یک نوبت رزرو کن." },
  { e: "🏷️", cat: TIP_GROOMING, t: "محصولات و برند", d: "واژه‌ها: product، brand، label، sensitive skin. یک محصول را معرفی کن." },
  { e: "💈", cat: TIP_GROOMING, t: "مو و مراقبت", d: "واژه‌ها: conditioner، dandruff، nourish، dry hair. مشکل مو را توضیح بده." },
  { e: "🤲", cat: TIP_GROOMING, t: "آداب بهداشت عمومی", d: "واژه‌ها: wash hands، cover cough، sanitize، tidy. یک عادت بهداشتی را بگو." },
  { e: "😴", cat: TIP_GROOMING, t: "خواب و شادابی پوست", d: "واژه‌ها: clean face، pillow، refresh، glow. رابطهٔ خواب و پوست را بگو." },
  { e: "💧", cat: TIP_GROOMING, t: "آب و آبرسانی", d: "واژه‌ها: hydrate، drink water، healthy، balance. اهمیت آب را توضیح بده." },
  { e: "🧳", cat: TIP_GROOMING, t: "بهداشت در سفر", d: "واژه‌ها: travel kit، sanitizer، wipes، compact. کیف بهداشتی سفر را ببند." },
  { e: "👁️", cat: TIP_GROOMING, t: "مراقبت از چشم", d: "واژه‌ها: eye drops، glasses، screen break، rest. مراقبت چشمی را توضیح بده." },
  { e: "🌬️", cat: TIP_GROOMING, t: "بهداشت دهان و نفس", d: "واژه‌ها: fresh breath، mouthwash، gum، clean. یک عادت دهانی را بگو." },
  { e: "💰", cat: TIP_GROOMING, t: "هزینهٔ مراقبت شخصی", d: "واژه‌ها: budget، affordable، deal، worth. یک خرید را توجیه کن." },
  { e: "🌱", cat: TIP_GROOMING, t: "عادت‌های سلامت شخصی", d: "واژه‌ها: habit، consistent، self-care، balance. یک عادت تازه را بساز." },
];
