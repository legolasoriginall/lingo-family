import { MISTAKES_MORE } from "./mistakes-more";
import { MISTAKES_MORE2 } from "./mistakes-more2";
export type MistakeCat = "گرامر" | "واژه و حرف اضافه" | "ساختار جمله" | "تلفظ و املا";

export type Mistake = {
  wrong: string;
  right: string;
  fa: string;
  tip: string;
  cat: MistakeCat;
};

export const MISTAKE_CATS: MistakeCat[] = ["گرامر", "واژه و حرف اضافه", "ساختار جمله", "تلفظ و املا"];

const M = (wrong: string, right: string, fa: string, tip: string, cat: MistakeCat): Mistake => ({ wrong, right, fa, tip, cat });

/** ۷۷ اشتباه رایج فارسی‌زبان‌ها: ❌ غلط → ✅ درست + دلیل فارسی + نکته. */
const MISTAKES_BASE: Mistake[] = [
  M("I am agree.", "I agree.", "agree خودش فعل است و am نمی‌خواهد.", "I agree with you.", "گرامر"),
  M("more better", "better", "better خودش تفضیلی است؛ more اضافه است.", "This is better.", "گرامر"),
  M("I have 10 years old.", "I am 10 years old.", "سن را با am می‌گوییم نه have.", "کوتاهش: I'm 10.", "گرامر"),
  M("He go to school.", "He goes to school.", "سوم شخص مفرد s می‌گیرد.", "she / he / it + s", "گرامر"),
  M("She don't like it.", "She doesn't like it.", "سوم شخص: doesn't نه don't.", "He doesn't, She doesn't", "گرامر"),
  M("informations", "information", "غیرقابل شمارش است؛ جمع ندارد.", "a lot of information", "واژه و حرف اضافه"),
  M("advices", "advice", "توصیه هم غیرقابل شمارش است.", "some good advice", "واژه و حرف اضافه"),
  M("furnitures", "furniture", "مبلمان جمع ندارد.", "a lot of furniture", "واژه و حرف اضافه"),
  M("at the morning", "in the morning", "با morning/afternoon/evening از in استفاده کن.", "فقط night با at می‌آید: at night", "واژه و حرف اضافه"),
  M("married with Sara", "married to Sara", "ازدواج کردن با to می‌آید.", "She is married to Ali.", "واژه و حرف اضافه"),
  M("depend of you", "depend on you", "حرف اضافهٔ depend همیشه on است.", "It depends on the weather.", "واژه و حرف اضافه"),
  M("interested for music", "interested in music", "علاقه‌مند با in می‌آید.", "good at ولی interested in", "واژه و حرف اضافه"),
  M("good in math", "good at math", "خوب بودن در چیزی با at می‌آید.", "She is good at English.", "واژه و حرف اضافه"),
  M("It's me's book.", "It's my book. / It's mine.", "دو مالکیت پشت سر هم نمی‌آید.", "my book = mine", "گرامر"),
  M("Me and Sara went.", "Sara and I went.", "اول اسم طرف، بعد I و همیشه I بزرگ.", "Sara and I are friends.", "گرامر"),
  M("I am boring.", "I am bored.", "boring یعنی حوصله‌سربر! حوصله‌ام سر رفته = bored.", "ed برای حس، ing برای ویژگی", "واژه و حرف اضافه"),
  M("Can you borrow me money?", "Can you lend me money?", "قرض گرفتن borrow، قرض دادن lend است.", "May I borrow your pen?", "واژه و حرف اضافه"),
  M("He said me hello.", "He said hello to me. / He told me hello.", "said به to نیاز دارد؛ told مستقیم می‌آید.", "say + to, tell + کس", "گرامر"),
  M("too happy today", "very happy today", "too یعنی «بیش از حد» (منفی)؛ برای مثبت very بگو.", "too hot ولی very happy", "واژه و حرف اضافه"),
  M("There is two cats.", "There are two cats.", "جمع با are می‌آید.", "There is one, There are two", "گرامر"),
  M("He is teacher.", "He is a teacher.", "قبل از شغل و ملیت a/an لازم است.", "She is a doctor. / He is an engineer.", "گرامر"),
  M("I need a bread.", "I need some bread.", "bread غیرقابل شمارش است؛ a نمی‌گیرد.", "a piece of bread / some bread", "واژه و حرف اضافه"),
  M("Give me a paper.", "Give me a sheet of paper.", "paper غیرقابل شمارش است؛ ورق کاغذ می‌شود a sheet of paper.", "a piece of paper", "واژه و حرف اضافه"),
  M("I didn't went.", "I didn't go.", "بعد از didn't فعل به شکل ساده برمی‌گردد.", "Did you go? / I didn't go.", "گرامر"),
  M("He can sings.", "He can sing.", "بعد از افعال کمکی (can, must, should) فعل ساده می‌آید.", "She can swim.", "گرامر"),
  M("I want go home.", "I want to go home.", "want + to + فعل.", "I want to eat.", "گرامر"),
  M("He is older that me.", "He is older than me.", "در مقایسه than می‌آید نه that.", "taller than, bigger than", "گرامر"),
  M("I am very like it.", "I really like it.", "like فعل است؛ «خیلی» با really می‌آید.", "I really like pizza.", "ساختار جمله"),
  M("I went to home.", "I went home.", "home قید است و to نمی‌خواهد.", "go home / come home / get home", "واژه و حرف اضافه"),
  M("I arrived to Tehran.", "I arrived in Tehran.", "arrive with in (شهر/کشور) و at (مکان).", "arrive in Tehran / arrive at the airport", "واژه و حرف اضافه"),
  M("I listened music.", "I listened to music.", "listen همیشه با to می‌آید.", "listen to the teacher", "واژه و حرف اضافه"),
  M("I discussed about it.", "I discussed it.", "discuss مفعول مستقیم می‌گیرد؛ about لازم نیست.", "We discussed the plan.", "واژه و حرف اضافه"),
  M("I explained him the lesson.", "I explained the lesson to him.", "explain + چیز + to + شخص.", "She explained the rule to me.", "ساختار جمله"),
  M("I am here since two years.", "I have been here for two years.", "مدت با for و زمان با since + حال کامل.", "for two years / since 2020", "گرامر"),
  M("Yesterday I am going to school.", "Yesterday I went to school.", "گذشته باید گذشتهٔ ساده باشد.", "yesterday + past simple", "گرامر"),
  M("If I will see him, I will tell him.", "If I see him, I will tell him.", "بعد از if در شرط نوع اول، فعل حال ساده می‌آید نه will.", "If it rains, I will stay home.", "گرامر"),
  M("When I will arrive, I will call you.", "When I arrive, I will call you.", "بعد از when / until / before / after فعل آیندهٔ ساده می‌آید.", "When I arrive, I'll call you.", "گرامر"),
  M("I am knowing him.", "I know him.", "know فعل حالتی است و ing نمی‌گیرد.", "I know / I like / I want", "گرامر"),
  M("He is having a car.", "He has a car.", "have به معنی «داشتن» استمراری نمی‌شود.", "He has two sisters.", "گرامر"),
  M("I have seen him yesterday.", "I saw him yesterday.", "با زمان مشخص گذشته، حال کامل نمی‌آید.", "yesterday / last week + past simple", "گرامر"),
  M("I am born in 2000.", "I was born in 2000.", "تولد در گذشته است: was/were born.", "I was born in 2000.", "گرامر"),
  M("My hairs are long.", "My hair is long.", "hair به‌معنی موی سر غیرقابل شمارش است.", "Her hair is black.", "واژه و حرف اضافه"),
  M("Open the light.", "Turn on the light.", "چراغ را روشن کردن = turn on the light.", "Turn on / Turn off", "واژه و حرف اضافه"),
  M("Close the light.", "Turn off the light.", "چراغ را خاموش کردن = turn off the light.", "Turn off the TV.", "واژه و حرف اضافه"),
  M("My family is four people.", "There are four people in my family.", "برای تعداد اعضای خانواده از There are استفاده کن.", "There are four people in my family.", "ساختار جمله"),
  M("How do you call this?", "What do you call this?", "برای پرسیدن نام چیزی What do you call…؟ می‌گوییم.", "What do you call this in English?", "ساختار جمله"),
  M("I go to school by foot.", "I go to school on foot.", "پیاده رفتن = on foot.", "on foot / by bus / by car", "واژه و حرف اضافه"),
  M("I went there by my car.", "I went there in my car.", "با ماشین شخصی: in my car (by car بدون my).", "in my car / by car", "واژه و حرف اضافه"),
  M("I am free in Friday.", "I am free on Friday.", "با روزهای هفته on می‌آید.", "on Friday / on Monday", "واژه و حرف اضافه"),
  M("I was born at 1990.", "I was born in 1990.", "با سال in می‌آید نه at.", "in 1990 / on 5 May", "واژه و حرف اضافه"),
  M("I go to bed at the night.", "I go to bed at night.", "at night بدون the.", "at night / in the evening", "واژه و حرف اضافه"),
  M("I prefer tea than coffee.", "I prefer tea to coffee.", "prefer با to می‌آید.", "I prefer tea to coffee.", "واژه و حرف اضافه"),
  M("I am afraid from dogs.", "I am afraid of dogs.", "afraid با of می‌آید.", "afraid of the dark", "واژه و حرف اضافه"),
  M("I am angry from you.", "I am angry with you.", "angry with کسی، angry at چیزی.", "angry with my brother", "واژه و حرف اضافه"),
  M("I am tired from waiting.", "I am tired of waiting.", "tired of = خسته از (یکنواختی).", "tired of homework", "واژه و حرف اضافه"),
  M("I am waiting you.", "I am waiting for you.", "wait همیشه با for می‌آید.", "wait for the bus", "واژه و حرف اضافه"),
  M("I can't to speak English.", "I can't speak English.", "بعد از can't فعل ساده بدون to.", "I can't swim.", "گرامر"),
  M("I must to go.", "I must go.", "بعد از must فعل ساده بدون to.", "You must study.", "گرامر"),
  M("I enjoy to read.", "I enjoy reading.", "enjoy + فعل با ing.", "enjoy playing / enjoy reading", "گرامر"),
  M("I want that you come.", "I want you to come.", "want + شخص + to + فعل.", "I want you to help me.", "ساختار جمله"),
  M("I saw him two days before.", "I saw him two days ago.", "برای گذشته «… قبل» ago می‌شود نه before.", "two days ago / last year", "واژه و حرف اضافه"),
  M("She suggested me to go.", "She suggested that I go. / She suggested going.", "suggest با me + to نمی‌آید.", "I suggest going home.", "ساختار جمله"),
  M("I am go to school.", "I go to school.", "فعل to be و فعل اصلی با هم نمی‌آیند (در حال ساده).", "I go / I am going", "گرامر"),
  M("I have went to school.", "I have gone to school.", "بعد از have/has شکل سوم (V3) می‌آید نه V2.", "have gone / have eaten", "گرامر"),
  M("Where you are going?", "Where are you going?", "در سؤال، فعل کمکی قبل از فاعل می‌آید.", "Where are you going? / What do you want?", "ساختار جمله"),
  M("What you want?", "What do you want?", "در سؤال حال ساده do/does لازم است.", "What do you want? / Where do you live?", "ساختار جمله"),
  M("I know what is his name.", "I know what his name is.", "در سؤال غیرمستقیم، ترتیب فاعل + فعل است نه فعل + فاعل.", "Tell me where he lives.", "ساختار جمله"),
  M("I am very much tired.", "I am very tired.", "very much بعد از فعل می‌آید، قبل از صفت not.", "I like it very much. / I am very tired.", "ساختار جمله"),
  M("I have a good news for you.", "I have good news for you.", "news غیرقابل شمارش است؛ a نمی‌گیرد.", "some good news", "واژه و حرف اضافه"),
  M("I was go to school yesterday.", "I went to school yesterday.", "گذشتهٔ ساده فقط یک فعل می‌خواهد: went.", "I went / I was going", "گرامر"),
  M("I didn't have no money.", "I didn't have any money.", "انگلیسی منفیِ دوگانه ندارد؛ با didn't از any استفاده کن.", "I didn't have any money.", "گرامر"),
  M("I didn't meet him since 2020.", "I haven't seen him since 2020.", "since + حال کامل: از ۲۰۲۰ تا حالا.", "I haven't seen him since 2020.", "گرامر"),
  M("It is rain.", "It is raining.", "باران می‌بارد = It is raining.", "It is snowing.", "گرامر"),
  M("I have cold.", "I have a cold.", "سرماخوردگی = a cold (با a).", "I have a cold.", "واژه و حرف اضافه"),
  M("She is as tall than me.", "She is as tall as me.", "در مقایسهٔ تساوی as … as می‌آید.", "as fast as / as big as", "واژه و حرف اضافه"),
  M("This is different than mine.", "This is different from mine.", "different با from می‌آید.", "different from", "واژه و حرف اضافه"),
  M("This is the same like mine.", "This is the same as mine.", "the same با as می‌آید.", "the same as", "واژه و حرف اضافه"),
  M("recieve", "receive", "قاعدهٔ i before e except after c: بعد از c حرف e اول می‌آید.", "receive, ceiling, deceive", "تلفظ و املا"),
  M("definately", "definitely", "از definite می‌آید + ly؛ a در آن نیست.", "definite → definitely", "تلفظ و املا"),
  M("tommorow", "tomorrow", "فقط یک m و دو r: to-mor-row.", "tomorrow = فردا", "تلفظ و املا"),
  M("beutiful", "beautiful", "املای درست: beau-ti-ful.", "beauty → beautiful", "تلفظ و املا"),
  M("freind", "friend", "در friend ترتیب ie است نه ei.", "a good friend", "تلفظ و املا"),
  M("writting", "writing", "write → writing: e آخر حذف می‌شود، t دو برابر نمی‌شود.", "write → writing", "تلفظ و املا"),
  M("runing", "running", "فعل یک‌هجایی با الگوی صامت+مصوت+صامت: صامت آخر دو برابر می‌شود.", "run → running / sit → sitting", "تلفظ و املا"),
  M("happyness", "happiness", "y بعد از صامت به i تبدیل می‌شود: happy + ness → happiness.", "happy → happiness / easy → easily", "تلفظ و املا"),
];

const MISTAKE_SEEN = new Set<string>();
export const MISTAKES: Mistake[] = [...MISTAKES_BASE, ...MISTAKES_MORE, ...MISTAKES_MORE2].filter((m) => {
  const key = m.wrong.trim().toLowerCase();
  if (MISTAKE_SEEN.has(key)) return false;
  MISTAKE_SEEN.add(key);
  return true;
});

export function searchMistakes(q: string, cat?: string): Mistake[] {
  const s = q.trim().toLowerCase();
  return MISTAKES.filter((m) =>
    (!cat || cat === "همه" || m.cat === cat) &&
    (!s || (m.wrong + m.right + m.fa + m.tip).toLowerCase().includes(s)),
  );
}
