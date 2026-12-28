/**
 * تکیه و آهنگ (word stress & intonation): ۳۲ قاعدهٔ عملی با مثال.
 * تکیه با حروف بزرگ نشان داده شده: im-POR-tant.
 */
export type StressKind = "پسوند" | "پیشوند" | "ترکیب" | "اسم و فعل" | "جمله" | "آهنگ";

export type StressExample = { en: string; stress: string; fa: string };

export type StressRule = {
  id: string;
  kind: StressKind;
  title: string;
  ruleFa: string;
  examples: StressExample[];
  tip?: string;
};

export const STRESS_KINDS: StressKind[] = ["پسوند", "پیشوند", "ترکیب", "اسم و فعل", "جمله", "آهنگ"];

export const STRESS_KIND_ICONS: Record<StressKind, string> = {
  "پسوند": "🔚", "پیشوند": "🔜", "ترکیب": "🧩", "اسم و فعل": "🔀", "جمله": "📏", "آهنگ": "🎵",
};

const E = (en: string, stress: string, fa: string): StressExample => ({ en, stress, fa });

export const STRESS_RULES: StressRule[] = [
  {
    id: "sf-tion", kind: "پسوند", title: "-tion / -sion / -cian",
    ruleFa: "تکیه روی هجای قبل از پسوند می‌افتد.",
    examples: [
      E("nation", "NA-tion", "ملت"),
      E("education", "e-du-CA-tion", "آموزش"),
      E("decision", "de-CI-sion", "تصمیم"),
      E("musician", "mu-SI-cian", "موسیقی‌دان"),
    ],
    tip: "این پسوند همیشه تکیه را به خودش جذب می‌کند؛ هجای قبل را بلند بگو.",
  },
  {
    id: "sf-ic", kind: "پسوند", title: "-ic / -ical",
    ruleFa: "تکیه یک هجا قبل از -ic است.",
    examples: [
      E("economic", "e-co-NOM-ic", "اقتصادی"),
      E("scientific", "sci-en-TIF-ic", "علمی"),
      E("photographic", "pho-to-GRAPH-ic", "عکاسی‌وار"),
      E("musical", "MU-si-cal", "موسیقایی"),
    ],
    tip: "economics و musician هم همین الگو را دارند: eco-NOM-ics، mu-SI-cian.",
  },
  {
    id: "sf-ity", kind: "پسوند", title: "-ity / -ety",
    ruleFa: "تکیه روی هجای قبل از پسوند.",
    examples: [
      E("ability", "a-BIL-i-ty", "توانایی"),
      E("possibility", "pos-si-BIL-i-ty", "احتمال"),
      E("variety", "va-RI-e-ty", "تنوع"),
    ],
  },
  {
    id: "sf-ify", kind: "پسوند", title: "-ify / -efy",
    ruleFa: "تکیه روی هجای قبل از پسوند.",
    examples: [
      E("identify", "i-DEN-ti-fy", "شناسایی کردن"),
      E("clarify", "CLAR-i-fy", "روشن کردن"),
      E("simplify", "SIM-pli-fy", "ساده کردن"),
    ],
    tip: "clarify و simplify تکیه را روی هجای اول نگه می‌دارند چون ریشه تک‌هجایی است.",
  },
  {
    id: "sf-ology", kind: "پسوند", title: "-ology / -ography",
    ruleFa: "تکیه روی هجای قبل از -logy/-graphy، یعنی «او».",
    examples: [
      E("biology", "bi-OL-o-gy", "زیست‌شناسی"),
      E("psychology", "psy-CHOL-o-gy", "روان‌شناسی"),
      E("geography", "ge-OG-ra-phy", "جغرافیا"),
    ],
  },
  {
    id: "sf-ious", kind: "پسوند", title: "-ious / -eous / -uous",
    ruleFa: "تکیه روی هجای قبل از پسوند.",
    examples: [
      E("delicious", "de-LI-cious", "خوشمزه"),
      E("courageous", "cou-RA-geous", "شجاع"),
      E("continuous", "con-TIN-u-ous", "پیوسته"),
    ],
  },
  {
    id: "sf-ial", kind: "پسوند", title: "-ial / -ual / -ian",
    ruleFa: "تکیه روی هجای قبل از پسوند.",
    examples: [
      E("commercial", "com-MER-cial", "تجاری"),
      E("individual", "in-di-VID-u-al", "فردی"),
      E("Canadian", "Ca-NA-di-an", "کانادایی"),
    ],
  },
  {
    id: "sf-ance", kind: "پسوند", title: "-ance / -ence / -ant / -ent",
    ruleFa: "معمولاً تکیه روی هجای قبل از پسوند می‌ماند.",
    examples: [
      E("importance", "im-POR-tance", "اهمیت"),
      E("difference", "DIF-fer-ence", "تفاوت"),
      E("intelligent", "in-TEL-li-gent", "باهوش"),
    ],
  },
  {
    id: "sf-ment", kind: "پسوند", title: "-ment / -ness / -ly / -ful / -less",
    ruleFa: "تکیه را تغییر نمی‌دهند؛ همان تکیهٔ کلمهٔ پایه می‌ماند.",
    examples: [
      E("development", "de-VEL-op-ment", "توسعه"),
      E("happiness", "HAP-pi-ness", "خوشبختی"),
      E("carefully", "CARE-ful-ly", "با دقت"),
      E("hopeless", "HOPE-less", "ناامید"),
    ],
    tip: "پسوندهای «خنثی» را حفظ کن: تکیه جابه‌جا نمی‌شود.",
  },
  {
    id: "sf-able", kind: "پسوند", title: "-able / -ible / -ive",
    ruleFa: "معمولاً تکیه را نگه می‌دارند یا یک هجا عقب می‌برند.",
    examples: [
      E("comfortable", "COM-fort-a-ble", "راحت"),
      E("possible", "POS-si-ble", "ممکن"),
      E("creative", "cre-A-tive", "خلاق"),
    ],
  },
  {
    id: "sf-ate", kind: "پسوند", title: "-ate در فعل و در اسم/صفت",
    ruleFa: "در فعل‌های دو هجایی تکیه روی هجای دوم؛ در اسم/صفت سه‌هجایی روی هجای سوم از آخر.",
    examples: [
      E("create", "cre-ATE", "خلق کردن (فعل)"),
      E("celebrate", "CEL-e-brate", "جشن گرفتن (فعل سه‌هجایی)"),
      E("fortunate", "FOR-tu-nate", "خوش‌شانس (صفت)"),
      E("delicate", "DEL-i-cate", "ظریف (صفت)"),
    ],
  },
  {
    id: "sf-ise", kind: "پسوند", title: "-ise / -ize",
    ruleFa: "تکیه معمولاً یک هجا قبل از پسوند می‌ماند.",
    examples: [
      E("realise", "RE-al-ise", "متوجه شدن"),
      E("organise", "OR-gan-ise", "سازمان دادن"),
      E("apologise", "a-POL-o-gise", "عذرخواهی کردن"),
    ],
  },
  {
    id: "pf-unstressed", kind: "پیشوند", title: "پیشوندهای بی‌تکیه",
    ruleFa: "un-, dis-, re-, pre-, de-, in-, im-, mis- تکیه نمی‌گیرند؛ تکیه روی ریشه می‌ماند.",
    examples: [
      E("unhappy", "un-HAP-py", "ناراحت"),
      E("disagree", "dis-a-GREE", "مخالف بودن"),
      E("rewrite", "re-WRITE", "بازنویسی کردن"),
      E("impossible", "im-POS-si-ble", "غیرممکن"),
    ],
  },
  {
    id: "pf-self", kind: "پیشوند", title: "-self / -selves",
    ruleFa: "تکیه روی self/selves است.",
    examples: [
      E("myself", "my-SELF", "خودم"),
      E("yourself", "your-SELF", "خودت"),
      E("themselves", "them-SELVES", "خودشان"),
    ],
  },
  {
    id: "pf-num", kind: "پیشوند", title: "اعداد -teen و -ty",
    ruleFa: "thirTEEN تکیه روی teen؛ THIRty تکیه روی هجای اول — تفاوت در شنیدن مهم است.",
    examples: [
      E("thirteen", "thir-TEEN", "سیزده"),
      E("thirty", "THIR-ty", "سی"),
      E("fourteen", "four-TEEN", "چهارده"),
      E("forty", "FOR-ty", "چهل"),
    ],
    tip: "در تلفن اگر مطمئن نیستی بپرس: one-three or three-zero?",
  },
  {
    id: "cp-noun-noun", kind: "ترکیب", title: "اسم + اسم",
    ruleFa: "تکیه روی جزء اول می‌افتد.",
    examples: [
      E("football", "FOOT-ball", "فوتبال"),
      E("bedroom", "BED-room", "اتاق خواب"),
      E("toothbrush", "TOOTH-brush", "مسواک"),
      E("shopping bag", "SHOP-ping bag", "کیسهٔ خرید"),
    ],
  },
  {
    id: "cp-adj-noun", kind: "ترکیب", title: "صفت + اسم",
    ruleFa: "هر دو تکیه دارند، ولی تکیهٔ اصلی روی اسم است.",
    examples: [
      E("a big house", "a BIG HOUSE", "یک خانهٔ بزرگ"),
      E("a red car", "a RED CAR", "یک ماشین قرمز"),
    ],
  },
  {
    id: "cp-compound-adj", kind: "ترکیب", title: "صفت مرکب",
    ruleFa: "تکیه روی جزء دوم می‌افتد.",
    examples: [
      E("well-known", "well-KNOWN", "شناخته‌شده"),
      E("old-fashioned", "old-FASH-ioned", "قدیمی‌پسند"),
      E("easy-going", "ea-sy-GO-ing", "سهل‌گیر"),
    ],
  },
  {
    id: "cp-phrasal", kind: "ترکیب", title: "فعل عبارتی",
    ruleFa: "تکیه روی حرف اضافه/قید می‌افتد، نه فعل.",
    examples: [
      E("turn it off", "turn it OFF", "خاموشش کن"),
      E("get up", "get UP", "بلند شدن"),
      E("look after", "look AF-ter", "مراقبت کردن"),
    ],
    tip: "اگر مفعول ضمیر باشد بین فعل و particle می‌آید: turn it off (نه turn off it).",
  },
  {
    id: "vn-pairs", kind: "اسم و فعل", title: "اسم و فعل هم‌شکل",
    ruleFa: "اسم تکیه روی هجای اول، فعل روی هجای دوم.",
    examples: [
      E("record (n/v)", "RE-cord / re-CORD", "رکورد / ضبط کردن"),
      E("present (n/v)", "PRE-sent / pre-SENT", "هدیه / ارائه دادن"),
      E("object (n/v)", "OB-ject / ob-JECT", "شیء / اعتراض کردن"),
      E("increase (n/v)", "IN-crease / in-CREASE", "افزایش / افزایش یافتن"),
    ],
    tip: "این جفت‌ها را با هم حفظ کن؛ در شنیدن، تکیه معنا را عوض می‌کند.",
  },
  {
    id: "vn-more", kind: "اسم و فعل", title: "جفت‌های پرکاربرد دیگر",
    ruleFa: "همان قانون: اسم اول، فعل دوم.",
    examples: [
      E("permit", "PER-mit / per-MIT", "مجوز / اجازه دادن"),
      E("import", "IM-port / im-PORT", "واردات / وارد کردن"),
      E("suspect", "SUS-pect / sus-PECT", "مظنون / گمان کردن"),
      E("progress", "PRO-gress / pro-GRESS", "پیشرفت / پیش رفتن"),
    ],
  },
  {
    id: "ss-content", kind: "جمله", title: "کلمات محتوایی تکیه می‌گیرند",
    ruleFa: "اسم، فعل اصلی، صفت و قید تکیه دارند؛ حرف اضافه، ضمیر و فعل کمکی ضعیف‌اند.",
    examples: [
      E("I want to go to the park.", "I WANT to GO to the PARK.", "می‌خواهم به پارک بروم."),
      E("She is reading a book.", "She is READ-ing a BOOK.", "او دارد کتاب می‌خواند."),
    ],
    tip: "همین قانون دلیل تلفظ ضعیف of, to, a, the است: /əv/, /tə/, /ə/, /ðə/.",
  },
  {
    id: "ss-new-info", kind: "جمله", title: "اطلاعات تازه، تکیهٔ اصلی",
    ruleFa: "تکیهٔ اصلی روی خبر تازه (معمولاً آخر جمله) می‌نشیند.",
    examples: [
      E("I'd like a coffee, please.", "I'd like a COFFEE, please.", "یک قهوه می‌خواهم، لطفاً."),
      E("The meeting is on Monday.", "The MEET-ing is on MON-day.", "جلسه دوشنبه است."),
    ],
  },
  {
    id: "ss-contrast", kind: "جمله", title: "تکیهٔ تقابلی",
    ruleFa: "برای مقایسه، دو کلمه را با تکیهٔ قوی مقابل هم می‌گذاری.",
    examples: [
      E("I said blue, not red.", "I said BLUE, not RED.", "گفتم آبی، نه قرمز."),
      E("She wants tea, but I want coffee.", "She wants TEA, but I want COFF-ee.", "او چای می‌خواهد، ولی من قهوه."),
    ],
    tip: "تکیهٔ اشتباه پیام را عوض می‌کند: I didn't say THAT.",
  },
  {
    id: "ss-negation", kind: "جمله", title: "منفی و تأکید",
    ruleFa: "not و do/does/did در جملهٔ منفی و تأکیدی تکیه می‌گیرند.",
    examples: [
      E("I do not like it.", "I do NOT LIKE it.", "من دوستش ندارم."),
      E("I did call you!", "I DID CALL you!", "من زنگ زدم! (تأکید)"),
    ],
  },
  {
    id: "ss-numbers", kind: "جمله", title: "اعداد و واحدها",
    ruleFa: "عدد و واحد اندازه‌گیری هر دو تکیه دارند؛ در سرعت طبیعی واحد ضعیف می‌شود.",
    examples: [
      E("two hours and a half", "TWO HOURS and a HALF", "دو ساعت و نیم"),
      E("ten past seven", "TEN past SEV-en", "ده دقیقه بعد از هفت"),
    ],
  },
  {
    id: "in-yesno", kind: "آهنگ", title: "سؤال بله/خیر",
    ruleFa: "آهنگ در انتها بالا می‌رود (↗).",
    examples: [
      E("Are you ready?", "Are you REA-dy? ↗", "آماده‌ای؟"),
      E("Do you like tea?", "Do you like TEA? ↗", "چای دوست داری؟"),
    ],
  },
  {
    id: "in-wh", kind: "آهنگ", title: "سؤال با کلمهٔ پرسشی",
    ruleFa: "آهنگ در انتها پایین می‌آید (↘).",
    examples: [
      E("Where do you live?", "WHERE do you live? ↘", "کجا زندگی می‌کنی؟"),
      E("What time is it?", "WHAT TIME is it? ↘", "ساعت چند است؟"),
    ],
    tip: "سؤال wh- با آهنگ بالا معنای تعجب می‌دهد: You did WHAT? ↗",
  },
  {
    id: "in-list", kind: "آهنگ", title: "فهرست کردن",
    ruleFa: "هر مورد بالا می‌رود و مورد آخر پایین می‌آید: ↗ ↗ ↘.",
    examples: [
      E("I like apples, oranges and bananas.", "AP-ples ↗, OR-anges ↗ and ba-NA-nas ↘", "سیب، پرتقال و موز دوست دارم."),
      E("We need bread, milk and eggs.", "BREAD ↗, MILK ↗ and EGGS ↘", "نان، شیر و تخم‌مرغ لازم داریم."),
    ],
  },
  {
    id: "in-tag", kind: "آهنگ", title: "سؤال دنباله‌دار (tag question)",
    ruleFa: "اگر فقط تأیید می‌خواهی آهنگ پایین؛ اگر واقعاً می‌پرسی آهنگ بالا.",
    examples: [
      E("It's cold today, isn't it?", "It's COLD today, ISN'T it? ↘", "امروز سرد است، نه؟ (تأیید)"),
      E("You're coming, aren't you?", "You're COM-ing, AREN'T you? ↗", "می‌آیی، نه؟ (پرسش واقعی)"),
    ],
  },
  {
    id: "in-polite", kind: "آهنگ", title: "درخواست مؤدبانه",
    ruleFa: "آهنگ ملایم بالا (↗) مؤدبانه‌تر از دستور مستقیم است.",
    examples: [
      E("Could you help me?", "Could you HELP me? ↗", "می‌شود کمکم کنید؟"),
      E("Would you mind waiting?", "Would you MIND WAIT-ing? ↗", "اشکالی ندارد صبر کنید؟"),
    ],
  },
  {
    id: "in-surprise", kind: "آهنگ", title: "تعجب و همدلی",
    ruleFa: "پایین‌آمدنِ ناگهانی (↘) تعجب یا قطعیت نشان می‌دهد.",
    examples: [
      E("Really? That's amazing!", "REALLY? That's a-MA-zing! ↘", "واقعاً؟ فوق‌العاده است!"),
      E("Oh no, that's terrible.", "Oh NO, that's TER-ri-ble ↘", "وای نه، خیلی بد است."),
    ],
  },
  {
    id: "in-thought", kind: "آهنگ", title: "ادامهٔ فکر",
    ruleFa: "آهنگ بالا در میان جمله یعنی «حرفم تمام نشده».",
    examples: [
      E("Well... I think... we should wait.", "WELL ↗ ... I THINK ↗ ... we should WAIT ↘", "خب… فکر می‌کنم… باید صبر کنیم."),
    ],
  },
];

export function searchStress(q: string, kind: string): StressRule[] {
  const needle = q.trim().toLowerCase();
  return STRESS_RULES.filter((r) => {
    if (kind !== "همه" && r.kind !== kind) return false;
    if (!needle) return true;
    return (
      r.title.toLowerCase().includes(needle) ||
      r.ruleFa.includes(q.trim()) ||
      r.examples.some((e) => e.en.toLowerCase().includes(needle) || e.fa.includes(q.trim()))
    );
  });
}

/** قاعدهٔ مربوط به یک کلمه (برای معلم هوشمند): اول تطبیق مثال، بعد پسوند. */
export function stressFor(word: string): StressRule | null {
  const w = word.trim().toLowerCase().replace(/[^a-z-]/g, "");
  if (!w) return null;
  const byExample = STRESS_RULES.find((r) =>
    r.examples.some((e) => e.en.toLowerCase().split(/[\s/,]+/).includes(w)),
  );
  if (byExample) return byExample;
  const suffixMap: [string, string][] = [
    ["tion", "sf-tion"], ["sion", "sf-tion"], ["cian", "sf-tion"],
    ["ical", "sf-ic"], ["ic", "sf-ic"], ["ity", "sf-ity"], ["ety", "sf-ity"],
    ["ify", "sf-ify"], ["efy", "sf-ify"], ["ology", "sf-ology"], ["ography", "sf-ology"],
    ["ious", "sf-ious"], ["eous", "sf-ious"], ["uous", "sf-ious"],
    ["ial", "sf-ial"], ["ual", "sf-ial"], ["ian", "sf-ial"],
    ["ance", "sf-ance"], ["ence", "sf-ance"], ["ant", "sf-ance"], ["ent", "sf-ance"],
    ["ment", "sf-ment"], ["ness", "sf-ment"], ["ly", "sf-ment"], ["ful", "sf-ment"], ["less", "sf-ment"],
    ["able", "sf-able"], ["ible", "sf-able"], ["ive", "sf-able"],
    ["ate", "sf-ate"], ["ise", "sf-ise"], ["ize", "sf-ise"],
  ];
  for (const [suf, id] of suffixMap) {
    if (w.endsWith(suf) && w.length > suf.length + 2) {
      return STRESS_RULES.find((r) => r.id === id) ?? null;
    }
  }
  return null;
}
