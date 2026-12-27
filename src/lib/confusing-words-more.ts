import type { ConfusingPair } from "./confusing-words";

const W = (w: string, fa: string, exEn: string, exFa: string) => ({ w, fa, exEn, exFa });
const C = (
  id: string, emoji: string, level: ConfusingPair["level"],
  a: ConfusingPair["a"], b: ConfusingPair["b"], tip: string,
): ConfusingPair => ({ id, emoji, level, a, b, tip });

/** ۸ جفت کلمهٔ گیج‌کنندهٔ تازه — مکمل ۴۸ جفت فعلی. */
export const CONFUSING_PAIRS_MORE: ConfusingPair[] = [
  C("alone-lonely", "🧍", "متوسط",
    W("alone", "تنها (بدون کسی، بی‌بار مثبت یا خنثی)", "She lives alone in a small flat.", "او تنها در یک آپارتمان کوچک زندگی می‌کند."),
    W("lonely", "تنها و دلگیر (حس منفی)", "He feels lonely when he is alone.", "وقتی تنهاست احساس دلتنگی می‌کند."),
    "alone حالت واقعی است، lonely حس است: بودن با خودت vs دلتنگی."),
  C("cheap-low", "💰", "پایه",
    W("cheap", "ارزان (قیمت کم)", "This jacket is very cheap.", "این کاپشن خیلی ارزان است."),
    W("low", "کم (ارتفاع، صدا، میزان)", "The price is low, but the quality is high.", "قیمت پایین است ولی کیفیت بالا."),
    "برای قیمت cheap یا low price درست است؛ ولی «low quality» یعنی کیفیت پایین، نه ارزان."),
  C("borrow-lend", "🤝", "متوسط",
    W("borrow", "قرض گرفتن (از کسی)", "Can I borrow your pen?", "می‌توانم قلمت را قرض بگیرم؟"),
    W("lend", "قرض دادن (به کسی)", "Can you lend me your pen?", "می‌توانی قلمت را به من قرض بدهی؟"),
    "borrow از …، lend به …: I borrow FROM you / I lend TO you."),
  C("say-tell", "🗣️", "پایه",
    W("say", "گفتن (بدون مفعول شخصی مستقیم)", "He said goodbye.", "او خداحافظی کرد."),
    W("tell", "گفتن به کسی (با مفعول شخصی)", "He told me the truth.", "او حقیقت را به من گفت."),
    "tell + کس + چیز؛ say + چیز (+ to کس): say it to me / tell me."),
  C("high-tall", "📏", "پایه",
    W("high", "بلند (ارتفاع از سطح، قیمت، درجه)", "The mountain is very high.", "کوه خیلی بلند است."),
    W("tall", "قدبلند (برای انسان، ساختمان، درخت)", "My brother is very tall.", "برادرم خیلی قدبلند است."),
    "برای انسان و درخت tall؛ برای کوه، دیوار و قیمت high."),
  C("watch-look", "👀", "پایه",
    W("watch", "تماشا کردن (چیز متحرک)", "We watched a movie last night.", "دیشب فیلم تماشا کردیم."),
    W("look", "نگاه کردن (با at)", "Look at this photo!", "به این عکس نگاه کن!"),
    "watch = تماشای متحرک؛ look at = نگاه کردن؛ see = دیدن ناخواسته."),
  C("hope-wish", "🌈", "متوسط",
    W("hope", "امیدوار بودن (احتمال واقعی)", "I hope you pass the exam.", "امیدوارم در آزمون قبول شوی."),
    W("wish", "آرزو کردن (غالباً غیرواقعی)", "I wish I could fly.", "ای کاش می‌توانستم پرواز کنم."),
    "hope برای چیز ممکن؛ wish برای آرزوی دور از دسترس یا حسرت."),
  C("few-little", "🔢", "متوسط",
    W("few", "کم (قابل شمارش)", "There are few chairs in the room.", "چند صندلی کم در اتاق است."),
    W("little", "کم (غیرقابل شمارش)", "There is little water left.", "آب کمی باقی مانده است."),
    "few برای اسم‌های قابل شمارش؛ little برای غیرقابل شمارش. a few / a little = مقدار کم اما کافی."),
];
