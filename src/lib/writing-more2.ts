import type { WritingPrompt } from "./writing";

/** ۸ موضوع نوشتاری تازه (۳ پایه، ۳ متوسط، ۲ پیشرفته) — مکمل ۳۶ موضوع فعلی. */
export const WRITING_PROMPTS_MORE2: WritingPrompt[] = [
  // ── پایه ────────────────────────────────────────────────────────────────
  { id: "w-my-teacher", level: "پایه", titleFa: "معلم من", promptEn: "Write about your English teacher: what they look like, what they do in class and why you like them.", tips: ["صفت‌های ساده: kind, funny, patient", "از She/He teaches us ... استفاده کن"], words: ["teacher", "kind", "class", "teach", "smile"] },
  { id: "w-my-street", level: "پایه", titleFa: "خیابان من", promptEn: "Write about your street: what shops are there and what you can buy.", tips: ["از There is / There are استفاده کن", "نام مغازه‌ها: bakery, pharmacy, supermarket"], words: ["street", "shop", "buy", "near", "bakery"] },
  { id: "w-daily-schedule", level: "پایه", titleFa: "برنامهٔ روز من", promptEn: "Write five sentences about what you do every day, from morning to night.", tips: ["قید زمان: in the morning, in the evening", "افعال: get up, eat, study, sleep"], words: ["morning", "evening", "get up", "study", "sleep"] },
  // ── متوسط ───────────────────────────────────────────────────────────────
  { id: "w-volunteering", level: "متوسط", titleFa: "تجربهٔ داوطلبی", promptEn: "Write about a time you helped someone or volunteered. What did you do and how did you feel?", tips: ["زمان گذشته: helped, visited, felt", "از I felt ... because ... استفاده کن"], words: ["volunteer", "help", "feel", "experience", "community"] },
  { id: "w-food-culture", level: "متوسط", titleFa: "غذای محلی و فرهنگ", promptEn: "Describe a local dish from your city: how it is made and why people love it.", tips: ["مراحل پخت: first, then, finally", "از It is made with ... استفاده کن"], words: ["dish", "recipe", "local", "made", "delicious"] },
  { id: "w-learn-from-failure", level: "متوسط", titleFa: "یادگیری از یک شکست", promptEn: "Write about a time you failed at something. What did you learn from it?", tips: ["از At first ... but later ... استفاده کن", "نتیجه را با lesson یا realized بگو"], words: ["fail", "learn", "mistake", "realize", "try again"] },
  // ── پیشرفته ─────────────────────────────────────────────────────────────
  { id: "w-technology-work", level: "پیشرفته", titleFa: "فناوری و آیندهٔ کار", promptEn: "How will technology change the way people work in the next ten years? Discuss two effects.", tips: ["از will / might برای پیش‌بینی استفاده کن", "دو اثر مثبت و منفی را مقایسه کن"], words: ["technology", "work", "future", "effect", "change"] },
  { id: "w-learning-language-adult", level: "پیشرفته", titleFa: "یادگیری زبان در بزرگسالی", promptEn: "Is it harder to learn a language as an adult? Give your opinion and one solution.", tips: ["از although / however برای تضاد استفاده کن", "پیشنهاد را با should بگو"], words: ["adult", "language", "learn", "harder", "solution"] },
];
