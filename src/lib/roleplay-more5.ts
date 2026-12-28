import type { Roleplay } from "./roleplay-types";

/** ۴ نقش‌آفرینی پیشرفته (C1) — مکالمهٔ کاری و مذاکره. */
export const ROLEPLAYS_MORE5: Roleplay[] = [
  {
    id: "rp-salary", titleFa: "مذاکرهٔ حقوق", titleEn: "Negotiating a salary", level: "C1",
    setting: "اتاق جلسهٔ شرکت، بعد از پیشنهاد شغلی", role: "کارجو", goal: "بالا بردن حقوق پایه بدون رد کردن پیشنهاد",
    turns: [
      { tutor: "We are happy to offer you the role. Do you have any questions about the package?", tutorFa: "خوشحالیم که این نقش را پیشنهاد بدهیم. دربارهٔ بستهٔ حقوقی سؤالی داری؟", hint: "با قدردانی شروع کن، بعد تفاوت را مطرح کن.", keywords: [], model: "Thank you, I am excited about the role. The base is slightly below my expectations.", modelFa: "ممنون، از این نقش هیجان‌زده‌ام. حقوق پایه کمی پایین‌تر از انتظار من است." },
      { tutor: "What range did you have in mind?", tutorFa: "چه بازه‌ای در ذهن داشتی؟", hint: "بازه بده و به تجربه‌ات وصل کن، نه به نیاز شخصی.", keywords: [], model: "Given my five years in the field, I was hoping for ten percent more.", modelFa: "با توجه به پنج سال تجربه در این حوزه، ده درصد بیشتر انتظار داشتم." },
      { tutor: "We could adjust it after probation. Would that work?", tutorFa: "می‌توانیم بعد از دورهٔ آزمایشی تنظیم کنیم. قبول است؟", hint: "قبول کن، اما زمان و شرایط را مکتوب بخواه.", keywords: [], model: "That works, as long as we confirm the review date in writing.", modelFa: "قبول است، به شرط اینکه تاریخ بازبینی را کتبی تأیید کنیم." },
    ],
    tip: "«slightly below» نرم‌تر از «too low» است؛ در مذاکره لحن ملایم نتیجهٔ بهتری دارد.", link: "/situations",
  },
  {
    id: "rp-interview", titleFa: "مصاحبهٔ شغلی — پروژه و تجربه", titleEn: "A job interview", level: "C1",
    setting: "دفتر شرکت، مصاحبهٔ فنی", role: "کارجو", goal: "توضیح یک پروژه و مدیریت مهلت از دست رفته",
    turns: [
      { tutor: "Tell me about a project you led.", tutorFa: "از پروژه‌ای بگو که خودت هدایت کردی.", hint: "با نقش و نتیجه شروع کن، جزئیات را بعد بگو.", keywords: [], model: "I led a team of four that rebuilt our booking system in three months.", modelFa: "تیم چهارنفره‌ای را هدایت کردم که سیستم رزرو ما را در سه ماه بازسازی کرد." },
      { tutor: "What was the hardest part?", tutorFa: "سخت‌ترین بخشش چه بود؟", hint: "یک چالش واقعی و راه‌حلت را بگو.", keywords: [], model: "Aligning everyone on one deadline; I solved it with a weekly one-page update.", modelFa: "هم‌سو کردن همه روی یک مهلت؛ با یک گزارش یک‌صفحه‌ای هفتگی حلش کردم." },
      { tutor: "How do you handle a missed deadline?", tutorFa: "با مهلت از دست رفته چطور برخورد می‌کنی؟", hint: "شفافیت زودهنگام و برنامهٔ جایگزین را نشان بده.", keywords: [], model: "I flag it early, explain the cause, and propose a realistic new plan.", modelFa: "زود اعلام می‌کنم، علت را توضیح می‌دهم و برنامهٔ واقع‌بینانهٔ تازه پیشنهاد می‌دهم." },
    ],
    tip: "در پاسخ‌های مصاحبه از ساختار «وضعیت ← کار من ← نتیجه» استفاده کن.", link: "/situations",
  },
  {
    id: "rp-qa", titleFa: "پرسش و پاسخ ارائه", titleEn: "Q&A after a presentation", level: "C1",
    setting: "جلسهٔ ماهانهٔ تیم محصول", role: "ارائه‌دهنده", goal: "پاسخ دقیق به سؤال داده و عدد",
    turns: [
      { tutor: "Thanks for the talk. How did you measure the impact?", tutorFa: "ممنون از ارائه. تأثیر را چطور اندازه گرفتید؟", hint: "روش مقایسه و بازهٔ زمانی را بگو.", keywords: [], model: "We compared six weeks before and after the launch.", modelFa: "شش هفتهٔ قبل و بعد از راه‌اندازی را مقایسه کردیم." },
      { tutor: "Were the results statistically significant?", tutorFa: "نتایج از نظر آماری معنادار بودند؟", hint: "عدد سطح اطمینان را ذکر کن.", keywords: [], model: "Yes, at a confidence level of ninety-five percent.", modelFa: "بله، با سطح اطمینان نود و پنج درصد." },
      { tutor: "Could you share the detailed numbers?", tutorFa: "می‌توانید اعداد دقیق را به اشتراک بگذارید؟", hint: "تعهد زمانی مشخص بده و کانال را بگو.", keywords: [], model: "I will post the full report in the channel this afternoon.", modelFa: "گزارش کامل را امروز بعدازظهر در کانال می‌گذارم." },
    ],
    tip: "«confidence level» سطح اطمینان است؛ «significant» در آمار یعنی معنادار، نه مهم.", link: "/situations",
  },
  {
    id: "rp-contract", titleFa: "مذاکرهٔ قرارداد", titleEn: "Negotiating a contract", level: "C1",
    setting: "جلسهٔ تأمین‌کننده و خریدار", role: "مدیر خرید", goal: "جلو انداختن تحویل بدون جریمهٔ سنگین",
    turns: [
      { tutor: "We cannot move the delivery date without extra cost.", tutorFa: "بدون هزینهٔ اضافه نمی‌توانیم تاریخ تحویل را جلو بیندازیم.", hint: "راه‌حل جایگزین پیشنهاد بده، نه فشار.", keywords: [], model: "Could we split it into two shipments instead?", modelFa: "می‌توانیم به‌جای آن به دو محموله تقسیم کنیم؟" },
      { tutor: "That could work. What about the penalty clause?", tutorFa: "می‌تواند عملی باشد. جریمهٔ تأخیر چطور؟", hint: "شرط منصفانه بده و دلیل بیاور.", keywords: [], model: "A lower penalty for the first shipment would be fair, since the risk is lower.", modelFa: "جریمهٔ کمتر برای محمولهٔ اول منصفانه است، چون ریسک کمتر است." },
      { tutor: "Agreed. Can you send the revised draft?", tutorFa: "موافقم. پیش‌نویس اصلاح‌شده را می‌فرستید؟", hint: "تأیید کن و تیم حقوقی را اضافه کن.", keywords: [], model: "I will send it today and copy our legal team.", modelFa: "امروز می‌فرستم و تیم حقوقی‌مان را در جریان می‌گذارم." },
    ],
    tip: "«penalty clause» شرط جریمه است؛ برای پیشنهاد جایگزین از «instead» و «would be fair» استفاده کن.", link: "/situations",
  },
];
