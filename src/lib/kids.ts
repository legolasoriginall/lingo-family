// محتوای پایه برای کودکان — همه در یک ماژول تا یک صفحهٔ واحد داشته باشند.
export interface KidLetter { letter: string; word: string; fa: string; emoji: string; sound: string; exEn: string; exFa: string; }
export const KIDS_ALPHABET: KidLetter[] = [
  { letter: "A", word: "apple", fa: "سیب", emoji: "🍎", sound: "/æ/ — «اَ»", exEn: "A is for apple.", exFa: "A برای سیب است." },
  { letter: "B", word: "ball", fa: "توپ", emoji: "⚽", sound: "/b/ — «ب»", exEn: "B is for ball.", exFa: "B برای توپ است." },
  { letter: "C", word: "cat", fa: "گربه", emoji: "🐱", sound: "/k/ — «ک»", exEn: "C is for cat.", exFa: "C برای گربه است." },
  { letter: "D", word: "dog", fa: "سگ", emoji: "🐶", sound: "/d/ — «د»", exEn: "D is for dog.", exFa: "D برای سگ است." },
  { letter: "E", word: "egg", fa: "تخم‌مرغ", emoji: "🥚", sound: "/e/ — «اِ»", exEn: "E is for egg.", exFa: "E برای تخم‌مرغ است." },
  { letter: "F", word: "fish", fa: "ماهی", emoji: "🐟", sound: "/f/ — «ف»", exEn: "F is for fish.", exFa: "F برای ماهی است." },
  { letter: "G", word: "grapes", fa: "انگور", emoji: "🍇", sound: "/g/ — «گ»", exEn: "G is for grapes.", exFa: "G برای انگور است." },
  { letter: "H", word: "hat", fa: "کلاه", emoji: "👒", sound: "/h/ — «ه»", exEn: "H is for hat.", exFa: "H برای کلاه است." },
  { letter: "I", word: "ice cream", fa: "بستنی", emoji: "🍦", sound: "/ɪ/ — «ای» کوتاه", exEn: "I is for ice cream.", exFa: "I برای بستنی است." },
  { letter: "J", word: "juice", fa: "آب‌میوه", emoji: "🧃", sound: "/dʒ/ — «ج»", exEn: "J is for juice.", exFa: "J برای آب‌میوه است." },
  { letter: "K", word: "kite", fa: "بادبادک", emoji: "🪁", sound: "/k/ — «ک»", exEn: "K is for kite.", exFa: "K برای بادبادک است." },
  { letter: "L", word: "lion", fa: "شیر", emoji: "🦁", sound: "/l/ — «ل»", exEn: "L is for lion.", exFa: "L برای شیر است." },
  { letter: "M", word: "moon", fa: "ماه", emoji: "🌙", sound: "/m/ — «م»", exEn: "M is for moon.", exFa: "M برای ماه است." },
  { letter: "N", word: "nose", fa: "بینی", emoji: "👃", sound: "/n/ — «ن»", exEn: "N is for nose.", exFa: "N برای بینی است." },
  { letter: "O", word: "orange", fa: "پرتقال", emoji: "🍊", sound: "/ɒ/ — «اُ»", exEn: "O is for orange.", exFa: "O برای پرتقال است." },
  { letter: "P", word: "pizza", fa: "پیتزا", emoji: "🍕", sound: "/p/ — «پ»", exEn: "P is for pizza.", exFa: "P برای پیتزا است." },
  { letter: "Q", word: "queen", fa: "ملکه", emoji: "👸", sound: "/kw/ — «کو»", exEn: "Q is for queen.", exFa: "Q برای ملکه است." },
  { letter: "R", word: "rainbow", fa: "رنگین‌کمان", emoji: "🌈", sound: "/r/ — «ر»", exEn: "R is for rainbow.", exFa: "R برای رنگین‌کمان است." },
  { letter: "S", word: "sun", fa: "خورشید", emoji: "☀️", sound: "/s/ — «س»", exEn: "S is for sun.", exFa: "S برای خورشید است." },
  { letter: "T", word: "tiger", fa: "ببر", emoji: "🐯", sound: "/t/ — «ت»", exEn: "T is for tiger.", exFa: "T برای ببر است." },
  { letter: "U", word: "umbrella", fa: "چتر", emoji: "☔", sound: "/ʌ/ — «آ» کوتاه", exEn: "U is for umbrella.", exFa: "U برای چتر است." },
  { letter: "V", word: "vegetable", fa: "سبزیجات", emoji: "🥦", sound: "/v/ — «و»", exEn: "V is for vegetable.", exFa: "V برای سبزیجات است." },
  { letter: "W", word: "whale", fa: "نهنگ", emoji: "🐳", sound: "/w/ — «و»", exEn: "W is for whale.", exFa: "W برای نهنگ است." },
  { letter: "X", word: "box", fa: "جعبه", emoji: "📦", sound: "/ks/ — «کس»", exEn: "X is for box.", exFa: "X برای جعبه است." },
  { letter: "Y", word: "yellow", fa: "زرد", emoji: "💛", sound: "/j/ — «ی»", exEn: "Y is for yellow.", exFa: "Y برای زرد است." },
  { letter: "Z", word: "zebra", fa: "گورخر", emoji: "🦓", sound: "/z/ — «ز»", exEn: "Z is for zebra.", exFa: "Z برای گورخر است." },
];

export interface KidNumber { n: number; en: string; fa: string; sound: string; exEn: string; exFa: string; }
export const KIDS_NUMBERS: KidNumber[] = [
  { n: 1, en: "one", fa: "یک", sound: "/wʌn/", exEn: "I have one apple.", exFa: "من یک سیب دارم." },
  { n: 2, en: "two", fa: "دو", sound: "/tuː/", exEn: "Two cats are here.", exFa: "دو گربه این‌جا هستند." },
  { n: 3, en: "three", fa: "سه", sound: "/θriː/", exEn: "Three stars in the sky.", exFa: "سه ستاره در آسمان." },
  { n: 4, en: "four", fa: "چهار", sound: "/fɔːr/", exEn: "Four wheels on a car.", exFa: "چهار چرخ روی ماشین." },
  { n: 5, en: "five", fa: "پنج", sound: "/faɪv/", exEn: "Five fingers on a hand.", exFa: "پنج انگشت روی دست." },
  { n: 6, en: "six", fa: "شش", sound: "/sɪks/", exEn: "Six eggs in the box.", exFa: "شش تخم‌مرغ در جعبه." },
  { n: 7, en: "seven", fa: "هفت", sound: "/ˈsev.ən/", exEn: "Seven days in a week.", exFa: "هفت روز در هفته." },
  { n: 8, en: "eight", fa: "هشت", sound: "/eɪt/", exEn: "Eight legs on a spider.", exFa: "هشت پا روی عنکبوت." },
  { n: 9, en: "nine", fa: "نه", sound: "/naɪn/", exEn: "Nine planets in space.", exFa: "نه سیاره در فضا." },
  { n: 10, en: "ten", fa: "ده", sound: "/ten/", exEn: "Ten toes on two feet.", exFa: "ده انگشت پا روی دو پا." },
  { n: 11, en: "eleven", fa: "یازده", sound: "/ɪˈlev.ən/", exEn: "Eleven players on a team.", exFa: "یازده بازیکن در تیم." },
  { n: 12, en: "twelve", fa: "دوازده", sound: "/twelv/", exEn: "Twelve months in a year.", exFa: "دوازده ماه در سال." },
  { n: 13, en: "thirteen", fa: "سیزده", sound: "/ˌθɜːˈtiːn/", exEn: "Thirteen is a lucky number.", exFa: "سیزده عدد خوش‌شانسی است." },
  { n: 14, en: "fourteen", fa: "چهارده", sound: "/ˌfɔːˈtiːn/", exEn: "Fourteen days in two weeks.", exFa: "چهارده روز در دو هفته." },
  { n: 15, en: "fifteen", fa: "پانزده", sound: "/ˌfɪfˈtiːn/", exEn: "Fifteen minutes of reading.", exFa: "پانزده دقیقه خواندن." },
  { n: 16, en: "sixteen", fa: "شانزده", sound: "/ˌsɪkˈstiːn/", exEn: "Sixteen candles on the cake.", exFa: "شانزده شمع روی کیک." },
  { n: 17, en: "seventeen", fa: "هفده", sound: "/ˌsev.ənˈtiːn/", exEn: "Seventeen students in class.", exFa: "هفده دانش‌آموز در کلاس." },
  { n: 18, en: "eighteen", fa: "هجده", sound: "/ˌeɪˈtiːn/", exEn: "Eighteen years old.", exFa: "هجده ساله." },
  { n: 19, en: "nineteen", fa: "نوزده", sound: "/ˌnaɪnˈtiːn/", exEn: "Nineteen questions in the test.", exFa: "نوزده سؤال در آزمون." },
  { n: 20, en: "twenty", fa: "بیست", sound: "/ˈtwen.ti/", exEn: "Twenty days in three weeks.", exFa: "بیست روز در سه هفته." },
];

export interface KidOrdinal { n: number; en: string; fa: string; sound: string; exEn: string; exFa: string; }
export const KIDS_ORDINALS: KidOrdinal[] = [
  { n: 1, en: "first", fa: "اول", sound: "/fɜːst/", exEn: "I am first in line.", exFa: "من اول صف هستم." },
  { n: 2, en: "second", fa: "دوم", sound: "/ˈsek.ənd/", exEn: "The second book is blue.", exFa: "کتاب دوم آبی است." },
  { n: 3, en: "third", fa: "سوم", sound: "/θɜːd/", exEn: "Third time is the charm.", exFa: "بار سوم شانس است." },
  { n: 4, en: "fourth", fa: "چهارم", sound: "/fɔːθ/", exEn: "Fourth place is good.", exFa: "مقام چهارم خوب است." },
  { n: 5, en: "fifth", fa: "پنجم", sound: "/fɪfθ/", exEn: "The fifth day is Friday.", exFa: "روز پنجم جمعه است." },
  { n: 6, en: "sixth", fa: "ششم", sound: "/sɪksθ/", exEn: "Sixth sense is intuition.", exFa: "حس ششم شهود است." },
  { n: 7, en: "seventh", fa: "هفتم", sound: "/ˈsev.ənθ/", exEn: "Seventh heaven.", exFa: "بهشت هفتم." },
  { n: 8, en: "eighth", fa: "هشتم", sound: "/eɪtθ/", exEn: "Eighth note in music.", exFa: "نُت هشتم در موسیقی." },
  { n: 9, en: "ninth", fa: "نهم", sound: "/naɪnθ/", exEn: "Ninth month is September.", exFa: "ماه نهم سپتامبر است." },
  { n: 10, en: "tenth", fa: "دهم", sound: "/tenθ/", exEn: "Tenth anniversary.", exFa: "دهمین سالگرد." },
  { n: 11, en: "eleventh", fa: "یازدهم", sound: "/ɪˈlev.ənθ/", exEn: "Eleventh hour.", exFa: "ساعت یازدهم (آخرین لحظه)." },
  { n: 12, en: "twelfth", fa: "دوازدهم", sound: "/twelfθ/", exEn: "Twelfth night.", exFa: "شب دوازدهم." },
];

export interface KidColor { en: string; fa: string; hex: string; sound: string; exEn: string; exFa: string; }
export const KIDS_COLORS: KidColor[] = [
  { en: "red", fa: "قرمز", hex: "#ef4444", sound: "/red/", exEn: "The apple is red.", exFa: "سیب قرمز است." },
  { en: "blue", fa: "آبی", hex: "#3b82f6", sound: "/bluː/", exEn: "The sky is blue.", exFa: "آسمان آبی است." },
  { en: "green", fa: "سبز", hex: "#22c55e", sound: "/ɡriːn/", exEn: "The grass is green.", exFa: "چمن سبز است." },
  { en: "yellow", fa: "زرد", hex: "#eab308", sound: "/ˈjel.əʊ/", exEn: "The sun is yellow.", exFa: "خورشید زرد است." },
  { en: "orange", fa: "نارنجی", hex: "#f97316", sound: "/ˈɒr.ɪndʒ/", exEn: "The orange is orange.", exFa: "پرتقال نارنجی است." },
  { en: "purple", fa: "بنفش", hex: "#a855f7", sound: "/ˈpɜː.pəl/", exEn: "Grapes are purple.", exFa: "انگور بنفش است." },
  { en: "pink", fa: "صورتی", hex: "#ec4899", sound: "/pɪŋk/", exEn: "The flower is pink.", exFa: "گل صورتی است." },
  { en: "black", fa: "سیاه", hex: "#111827", sound: "/blæk/", exEn: "The cat is black.", exFa: "گربه سیاه است." },
  { en: "white", fa: "سفید", hex: "#f9fafb", sound: "/waɪt/", exEn: "The snow is white.", exFa: "برف سفید است." },
  { en: "brown", fa: "قهوه‌ای", hex: "#92400e", sound: "/braʊn/", exEn: "The bear is brown.", exFa: "خرس قهوه‌ای است." },
  { en: "gray", fa: "خاکستری", hex: "#6b7280", sound: "/ɡreɪ/", exEn: "The elephant is gray.", exFa: "فیل خاکستری است." },
];

export interface KidDay { en: string; fa: string; sound: string; exEn: string; exFa: string; }
export const KIDS_DAYS: KidDay[] = [
  { en: "Monday", fa: "دوشنبه", sound: "/ˈmʌn.deɪ/", exEn: "Monday is the first day of school.", exFa: "دوشنبه اولین روز مدرسه است." },
  { en: "Tuesday", fa: "سه‌شنبه", sound: "/ˈtjuːz.deɪ/", exEn: "Tuesday comes after Monday.", exFa: "سه‌شنبه بعد از دوشنبه می‌آید." },
  { en: "Wednesday", fa: "چهارشنبه", sound: "/ˈwenz.deɪ/", exEn: "Wednesday is midweek.", exFa: "چهارشنبه وسط هفته است." },
  { en: "Thursday", fa: "پنج‌شنبه", sound: "/ˈθɜːz.deɪ/", exEn: "Thursday is almost Friday.", exFa: "پنج‌شنبه تقریباً جمعه است." },
  { en: "Friday", fa: "جمعه", sound: "/ˈfraɪ.deɪ/", exEn: "Friday is a happy day.", exFa: "جمعه روز شادی است." },
  { en: "Saturday", fa: "شنبه", sound: "/ˈsæt.ə.deɪ/", exEn: "Saturday is for play.", exFa: "شنبه برای بازی است." },
  { en: "Sunday", fa: "یکشنبه", sound: "/ˈsʌn.deɪ/", exEn: "Sunday is rest day.", exFa: "یکشنبه روز استراحت است." },
];

export interface KidMonth { en: string; fa: string; sound: string; exEn: string; exFa: string; }
export const KIDS_MONTHS: KidMonth[] = [
  { en: "January", fa: "ژانویه", sound: "/ˈdʒæn.ju.ər.i/", exEn: "January is cold.", exFa: "ژانویه سرد است." },
  { en: "February", fa: "فوریه", sound: "/ˈfeb.ru.ər.i/", exEn: "February is short.", exFa: "فوریه کوتاه است." },
  { en: "March", fa: "مارس", sound: "/mɑːtʃ/", exEn: "March brings spring.", exFa: "مارس بهار را می‌آورد." },
  { en: "April", fa: "آوریل", sound: "/ˈeɪ.prəl/", exEn: "April has rain.", exFa: "آوریل باران دارد." },
  { en: "May", fa: "مه", sound: "/meɪ/", exEn: "May is beautiful.", exFa: "مه زیباست." },
  { en: "June", fa: "ژوئن", sound: "/dʒuːn/", exEn: "June is warm.", exFa: "ژوئن گرم است." },
  { en: "July", fa: "ژوئیه", sound: "/dʒuˈlaɪ/", exEn: "July is hot.", exFa: "ژوئیه داغ است." },
  { en: "August", fa: "اوت", sound: "/ˈɔː.ɡəst/", exEn: "August is summer.", exFa: "اوت تابستان است." },
  { en: "September", fa: "سپتامبر", sound: "/sepˈtem.bər/", exEn: "September starts school.", exFa: "سپتامبر مدرسه شروع می‌شود." },
  { en: "October", fa: "اکتبر", sound: "/ɒkˈtəʊ.bər/", exEn: "October has Halloween.", exFa: "اکتبر هالووین دارد." },
  { en: "November", fa: "نوامبر", sound: "/nəʊˈvem.bər/", exEn: "November is autumn.", exFa: "نوامبر پاییز است." },
  { en: "December", fa: "دسامبر", sound: "/dɪˈsem.bər/", exEn: "December has snow.", exFa: "دسامبر برف دارد." },
];

export interface KidShape { en: string; fa: string; emoji: string; sound: string; exEn: string; exFa: string; }
export const KIDS_SHAPES: KidShape[] = [
  { en: "circle", fa: "دایره", emoji: "⭕", sound: "/ˈsɜː.kəl/", exEn: "The wheel is a circle.", exFa: "چرخ یک دایره است." },
  { en: "square", fa: "مربع", emoji: "⬛", sound: "/skweər/", exEn: "The box is a square.", exFa: "جعبه یک مربع است." },
  { en: "triangle", fa: "مثلث", emoji: "🔺", sound: "/ˈtraɪ.æŋ.ɡəl/", exEn: "The pizza slice is a triangle.", exFa: "تکه پیتزا یک مثلث است." },
  { en: "rectangle", fa: "مستطیل", emoji: "▭", sound: "/ˈrek.tæŋ.ɡəl/", exEn: "The door is a rectangle.", exFa: "در یک مستطیل است." },
  { en: "star", fa: "ستاره", emoji: "⭐", sound: "/stɑːr/", exEn: "The star is bright.", exFa: "ستاره درخشان است." },
  { en: "heart", fa: "قلب", emoji: "❤️", sound: "/hɑːt/", exEn: "I love you with all my heart.", exFa: "با تمام قلبم دوستت دارم." },
  { en: "diamond", fa: "لوزی", emoji: "♦️", sound: "/ˈdaɪ.ə.mənd/", exEn: "The kite is a diamond.", exFa: "بادبادک یک لوزی است." },
  { en: "oval", fa: "بیضی", emoji: "⬭", sound: "/ˈəʊ.vəl/", exEn: "The egg is an oval.", exFa: "تخم‌مرغ یک بیضی است." },
];

export interface KidFamily { en: string; fa: string; emoji: string; sound: string; exEn: string; exFa: string; }
export const KIDS_FAMILY: KidFamily[] = [
  { en: "mother", fa: "مادر", emoji: "👩", sound: "/ˈmʌð.ər/", exEn: "My mother is kind.", exFa: "مادرم مهربان است." },
  { en: "father", fa: "پدر", emoji: "👨", sound: "/ˈfɑː.ðər/", exEn: "My father works hard.", exFa: "پدرم سخت کار می‌کند." },
  { en: "sister", fa: "خواهر", emoji: "👧", sound: "/ˈsɪs.tər/", exEn: "My sister is funny.", exFa: "خواهرم خنده‌دار است." },
  { en: "brother", fa: "برادر", emoji: "👦", sound: "/ˈbrʌð.ər/", exEn: "My brother plays football.", exFa: "برادرم فوتبال بازی می‌کند." },
  { en: "grandmother", fa: "مادربزرگ", emoji: "👵", sound: "/ˈɡræn.mʌð.ər/", exEn: "My grandmother cooks well.", exFa: "مادربزرگم خوب آشپزی می‌کند." },
  { en: "grandfather", fa: "پدربزرگ", emoji: "👴", sound: "/ˈɡræn.fɑː.ðər/", exEn: "My grandfather tells stories.", exFa: "پدربزرگم داستان می‌گوید." },
  { en: "baby", fa: "نوزاد", emoji: "👶", sound: "/ˈbeɪ.bi/", exEn: "The baby is sleeping.", exFa: "نوزاد خواب است." },
  { en: "aunt", fa: "خاله / عمه", emoji: "👩‍🦰", sound: "/ɑːnt/", exEn: "My aunt visits us.", exFa: "خاله‌ام به دیدن ما می‌آید." },
  { en: "uncle", fa: "دایی / عمو", emoji: "👨‍🦱", sound: "/ˈʌŋ.kəl/", exEn: "My uncle is tall.", exFa: "عمویم قدبلند است." },
  { en: "cousin", fa: "پسرعمو / دخترعمو", emoji: "🧒", sound: "/ˈkʌz.ən/", exEn: "My cousin is my friend.", exFa: "پسرعمویم دوست من است." },
];

export interface KidPhrase { en: string; fa: string; sound: string; }
export const KIDS_PHRASES: KidPhrase[] = [
  { en: "Hello!", fa: "سلام!", sound: "/həˈləʊ/" },
  { en: "Good morning!", fa: "صبح بخیر!", sound: "/ɡʊd ˈmɔː.nɪŋ/" },
  { en: "How are you?", fa: "حال شما چطور است؟", sound: "/haʊ ɑː juː/" },
  { en: "I am fine.", fa: "من خوبم.", sound: "/aɪ æm faɪn/" },
  { en: "Thank you.", fa: "متشکرم.", sound: "/θæŋk juː/" },
  { en: "Please.", fa: "لطفاً.", sound: "/pliːz/" },
  { en: "Sorry.", fa: "ببخشید.", sound: "/ˈsɒr.i/" },
  { en: "Goodbye.", fa: "خداحافظ.", sound: "/ˌɡʊdˈbaɪ/" },
  { en: "Yes.", fa: "بله.", sound: "/jes/" },
  { en: "No.", fa: "خیر.", sound: "/nəʊ/" },
  { en: "What is your name?", fa: "اسم شما چیست؟", sound: "/wɒt ɪz jɔː neɪm/" },
  { en: "My name is...", fa: "اسم من ... است.", sound: "/maɪ neɪm ɪz/" },
];

export interface KidPoem { title: string; lines: string[]; }
export const KIDS_POEMS: KidPoem[] = [
  { title: "Twinkle, Twinkle, Little Star", lines: [
    "Twinkle, twinkle, little star,",
    "How I wonder what you are!",
    "Up above the world so high,",
    "Like a diamond in the sky.",
  ] },
  { title: "Baa, Baa, Black Sheep", lines: [
    "Baa, baa, black sheep,",
    "Have you any wool?",
    "Yes sir, yes sir,",
    "Three bags full.",
  ] },
  { title: "Humpty Dumpty", lines: [
    "Humpty Dumpty sat on a wall,",
    "Humpty Dumpty had a great fall.",
    "All the king's horses and all the king's men,",
    "Couldn't put Humpty together again.",
  ] },
  { title: "Jack and Jill", lines: [
    "Jack and Jill went up the hill,",
    "To fetch a pail of water.",
    "Jack fell down and broke his crown,",
    "And Jill came tumbling after.",
  ] },
];
