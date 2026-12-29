/**
 * صحنه‌های رنگ‌آمیزی — مثل فعالیت‌های کتاب فمیلی، ولی تعاملی.
 * هر صحنه مجموعه‌ای از ناحیه‌های SVG است؛ کودک با کلیک هر ناحیه را رنگ می‌کند.
 */
export type ColoringRegion = {
  id: string;
  label: string;
  shape: "rect" | "circle" | "ellipse" | "polygon" | "path";
  attrs: Record<string, string | number>;
};

export type ColoringScene = {
  id: string;
  titleFa: string;
  emoji: string;
  /** واژه‌های انگلیسی مرتبط برای یادگیری هنگام رنگ‌آمیزی */
  words: { en: string; fa: string }[];
  regions: ColoringRegion[];
};

const R = (id: string, label: string, shape: ColoringRegion["shape"], attrs: Record<string, string | number>): ColoringRegion =>
  ({ id, label, shape, attrs });

export const COLORING_SCENES: ColoringScene[] = [
  {
    id: "house", titleFa: "خانهٔ من", emoji: "🏠",
    words: [{ en: "house", fa: "خانه" }, { en: "sun", fa: "خورشید" }, { en: "tree", fa: "درخت" }, { en: "door", fa: "در" }],
    regions: [
      R("sky", "آسمان", "rect", { x: 0, y: 0, width: 400, height: 240 }),
      R("sun", "خورشید", "circle", { cx: 340, cy: 55, r: 30 }),
      R("cloud", "ابر", "path", { d: "M60 60 a18 18 0 0 1 34-8 a14 14 0 0 1 24 8 a12 12 0 0 1-4 24 H70 a14 14 0 0 1-10-24 Z" }),
      R("grass", "چمن", "rect", { x: 0, y: 240, width: 400, height: 60 }),
      R("walkway", "مسیر", "polygon", { points: "175,300 225,300 210,230 190,230" }),
      R("trunk", "تنهٔ درخت", "rect", { x: 52, y: 170, width: 16, height: 70 }),
      R("leaves", "تاج درخت", "circle", { cx: 60, cy: 140, r: 42 }),
      R("wall", "دیوار خانه", "rect", { x: 130, y: 140, width: 150, height: 100 }),
      R("roof", "سقف", "polygon", { points: "120,140 290,140 205,80" }),
      R("chimney", "دودکش", "rect", { x: 245, y: 90, width: 18, height: 40 }),
      R("door", "در", "rect", { x: 185, y: 180, width: 34, height: 60 }),
      R("window1", "پنجرهٔ چپ", "rect", { x: 145, y: 160, width: 28, height: 28 }),
      R("window2", "پنجرهٔ راست", "rect", { x: 237, y: 160, width: 28, height: 28 }),
      R("flower", "گل", "circle", { cx: 330, cy: 250, r: 12 }),
    ],
  },
  {
    id: "cat", titleFa: "گربهٔ بازیگوش", emoji: "🐱",
    words: [{ en: "cat", fa: "گربه" }, { en: "ears", fa: "گوش‌ها" }, { en: "tail", fa: "دم" }, { en: "eyes", fa: "چشم‌ها" }],
    regions: [
      R("bg", "پس‌زمینه", "rect", { x: 0, y: 0, width: 400, height: 300 }),
      R("ground", "زمین", "rect", { x: 0, y: 250, width: 400, height: 50 }),
      R("tail", "دم", "path", { d: "M280 220 q60 -10 50 -70 q-4 -22 -22 -20 q14 12 8 34 q-8 34 -44 40 Z" }),
      R("body", "بدن", "ellipse", { cx: 210, cy: 210, rx: 85, ry: 55 }),
      R("belly", "شکم", "ellipse", { cx: 210, cy: 225, rx: 45, ry: 30 }),
      R("earL", "گوش چپ", "polygon", { points: "120,80 140,30 165,72" }),
      R("earR", "گوش راست", "polygon", { points: "195,72 220,30 240,80" }),
      R("head", "سر", "circle", { cx: 180, cy: 115, r: 62 }),
      R("eyeL", "چشم چپ", "circle", { cx: 158, cy: 105, r: 9 }),
      R("eyeR", "چشم راست", "circle", { cx: 202, cy: 105, r: 9 }),
      R("nose", "بینی", "polygon", { points: "172,128 188,128 180,140" }),
      R("bow", "پاپیون", "polygon", { points: "160,172 180,182 200,172 200,192 180,182 160,192" }),
    ],
  },
  {
    id: "fish", titleFa: "ماهی در دریا", emoji: "🐠",
    words: [{ en: "fish", fa: "ماهی" }, { en: "sea", fa: "دریا" }, { en: "bubble", fa: "حباب" }, { en: "sand", fa: "شن" }],
    regions: [
      R("water", "آب", "rect", { x: 0, y: 0, width: 400, height: 260 }),
      R("sand", "شن", "rect", { x: 0, y: 260, width: 400, height: 40 }),
      R("weed1", "گیاه دریایی", "path", { d: "M60 300 q-14 -40 6 -70 q16 -26 2 -60 q22 26 8 62 q-14 34 0 68 Z" }),
      R("weed2", "گیاه دریایی", "path", { d: "M340 300 q14 -36 -4 -64 q-14 -24 -2 -54 q-20 24 -8 56 q12 30 0 62 Z" }),
      R("tail", "دم ماهی", "polygon", { points: "255,150 310,110 310,190" }),
      R("body", "بدن ماهی", "ellipse", { cx: 190, cy: 150, rx: 80, ry: 50 }),
      R("fin", "باله", "polygon", { points: "180,105 215,70 225,108" }),
      R("stripe", "راه‌راه", "path", { d: "M200 103 q14 47 0 94 l22 -6 q10 -41 0 -82 Z" }),
      R("eye", "چشم", "circle", { cx: 145, cy: 138, r: 9 }),
      R("bubble1", "حباب", "circle", { cx: 105, cy: 80, r: 10 }),
      R("bubble2", "حباب", "circle", { cx: 85, cy: 50, r: 7 }),
      R("bubble3", "حباب", "circle", { cx: 120, cy: 30, r: 5 }),
    ],
  },
  {
    id: "butterfly", titleFa: "پروانه در باغ", emoji: "🦋",
    words: [{ en: "butterfly", fa: "پروانه" }, { en: "flower", fa: "گل" }, { en: "wings", fa: "بال‌ها" }, { en: "garden", fa: "باغ" }],
    regions: [
      R("sky", "آسمان", "rect", { x: 0, y: 0, width: 400, height: 250 }),
      R("grass", "چمن", "rect", { x: 0, y: 250, width: 400, height: 50 }),
      R("sun", "خورشید", "circle", { cx: 55, cy: 50, r: 26 }),
      R("wingUL", "بال بالا-چپ", "ellipse", { cx: 140, cy: 100, rx: 62, ry: 46 }),
      R("wingUR", "بال بالا-راست", "ellipse", { cx: 260, cy: 100, rx: 62, ry: 46 }),
      R("wingLL", "بال پایین-چپ", "ellipse", { cx: 150, cy: 165, rx: 44, ry: 34 }),
      R("wingLR", "بال پایین-راست", "ellipse", { cx: 250, cy: 165, rx: 44, ry: 34 }),
      R("spotL", "خال چپ", "circle", { cx: 140, cy: 100, r: 16 }),
      R("spotR", "خال راست", "circle", { cx: 260, cy: 100, r: 16 }),
      R("body", "بدن", "ellipse", { cx: 200, cy: 135, rx: 13, ry: 55 }),
      R("head", "سر", "circle", { cx: 200, cy: 72, r: 15 }),
      R("stem", "ساقهٔ گل", "rect", { x: 327, y: 235, width: 8, height: 60 }),
      R("petals", "گلبرگ‌ها", "path", { d: "M331 205 a14 14 0 1 1 -1 0 M311 225 a14 14 0 1 1 -1 0 M351 225 a14 14 0 1 1 -1 0 M331 243 a14 14 0 1 1 -1 0" }),
      R("center", "مرکز گل", "circle", { cx: 331, cy: 225, r: 11 }),
    ],
  },
  {
    id: "car", titleFa: "ماشین قرمز", emoji: "🚗",
    words: [{ en: "car", fa: "ماشین" }, { en: "wheel", fa: "چرخ" }, { en: "road", fa: "جاده" }, { en: "window", fa: "پنجره" }],
    regions: [
      R("sky", "آسمان", "rect", { x: 0, y: 0, width: 400, height: 220 }),
      R("sun", "خورشید", "circle", { cx: 345, cy: 50, r: 26 }),
      R("cloud", "ابر", "path", { d: "M70 55 a16 16 0 0 1 30-7 a12 12 0 0 1 21 7 a10 10 0 0 1-3 20 H78 a12 12 0 0 1-8-20 Z" }),
      R("road", "جاده", "rect", { x: 0, y: 220, width: 400, height: 80 }),
      R("line1", "خط جاده", "rect", { x: 30, y: 256, width: 50, height: 8 }),
      R("line2", "خط جاده", "rect", { x: 170, y: 256, width: 50, height: 8 }),
      R("line3", "خط جاده", "rect", { x: 310, y: 256, width: 50, height: 8 }),
      R("top", "اتاق ماشین", "path", { d: "M120 160 q10 -45 60 -45 h40 q50 0 60 45 Z" }),
      R("body", "بدنه", "rect", { x: 80, y: 155, width: 240, height: 55, rx: 14 }),
      R("win1", "پنجرهٔ جلو", "path", { d: "M138 155 q8 -32 44 -32 v32 Z" }),
      R("win2", "پنجرهٔ عقب", "path", { d: "M196 123 h22 q36 0 44 32 h-66 Z" }),
      R("wheel1", "چرخ جلو", "circle", { cx: 135, cy: 212, r: 26 }),
      R("wheel2", "چرخ عقب", "circle", { cx: 265, cy: 212, r: 26 }),
      R("hub1", "قالپاق جلو", "circle", { cx: 135, cy: 212, r: 11 }),
      R("hub2", "قالپاق عقب", "circle", { cx: 265, cy: 212, r: 11 }),
      R("light", "چراغ", "circle", { cx: 312, cy: 172, r: 8 }),
    ],
  },
  {
    id: "flower", titleFa: "گلدان گل", emoji: "🌸",
    words: [{ en: "flower", fa: "گل" }, { en: "pot", fa: "گلدان" }, { en: "leaf", fa: "برگ" }, { en: "petal", fa: "گلبرگ" }],
    regions: [
      R("bg", "پس‌زمینه", "rect", { x: 0, y: 0, width: 400, height: 300 }),
      R("table", "میز", "rect", { x: 0, y: 250, width: 400, height: 50 }),
      R("pot", "گلدان", "polygon", { points: "150,250 250,250 235,300 165,300" }),
      R("potrim", "لبهٔ گلدان", "rect", { x: 143, y: 238, width: 114, height: 16, rx: 6 }),
      R("stem", "ساقه", "rect", { x: 195, y: 130, width: 10, height: 110 }),
      R("leafL", "برگ چپ", "ellipse", { cx: 165, cy: 195, rx: 30, ry: 14 }),
      R("leafR", "برگ راست", "ellipse", { cx: 235, cy: 175, rx: 30, ry: 14 }),
      R("petal1", "گلبرگ", "ellipse", { cx: 200, cy: 65, rx: 18, ry: 30 }),
      R("petal2", "گلبرگ", "ellipse", { cx: 240, cy: 90, rx: 30, ry: 18 }),
      R("petal3", "گلبرگ", "ellipse", { cx: 225, cy: 130, rx: 18, ry: 28 }),
      R("petal4", "گلبرگ", "ellipse", { cx: 175, cy: 130, rx: 18, ry: 28 }),
      R("petal5", "گلبرگ", "ellipse", { cx: 160, cy: 90, rx: 30, ry: 18 }),
      R("center", "مرکز گل", "circle", { cx: 200, cy: 100, r: 22 }),
    ],
  },
  {
    id: "robot", titleFa: "ربات دوست‌داشتنی", emoji: "🤖",
    words: [{ en: "robot", fa: "ربات" }, { en: "eyes", fa: "چشم‌ها" }, { en: "arms", fa: "بازوها" }, { en: "button", fa: "دکمه" }],
    regions: [
      R("bg", "پس‌زمینه", "rect", { x: 0, y: 0, width: 400, height: 300 }),
      R("floor", "کف", "rect", { x: 0, y: 260, width: 400, height: 40 }),
      R("antenna", "آنتن", "rect", { x: 196, y: 30, width: 8, height: 26 }),
      R("antennaTip", "سر آنتن", "circle", { cx: 200, cy: 26, r: 10 }),
      R("head", "سر", "rect", { x: 150, y: 56, width: 100, height: 70, rx: 14 }),
      R("eyeL", "چشم چپ", "circle", { cx: 178, cy: 88, r: 12 }),
      R("eyeR", "چشم راست", "circle", { cx: 222, cy: 88, r: 12 }),
      R("mouth", "دهان", "rect", { x: 178, y: 108, width: 44, height: 8, rx: 4 }),
      R("body", "بدن", "rect", { x: 140, y: 135, width: 120, height: 90, rx: 12 }),
      R("screen", "صفحهٔ سینه", "rect", { x: 165, y: 150, width: 70, height: 40, rx: 8 }),
      R("button", "دکمه", "circle", { cx: 200, cy: 208, r: 9 }),
      R("armL", "بازوی چپ", "rect", { x: 108, y: 140, width: 26, height: 70, rx: 12 }),
      R("armR", "بازوی راست", "rect", { x: 266, y: 140, width: 26, height: 70, rx: 12 }),
      R("legL", "پای چپ", "rect", { x: 160, y: 228, width: 26, height: 40, rx: 10 }),
      R("legR", "پای راست", "rect", { x: 214, y: 228, width: 26, height: 40, rx: 10 }),
    ],
  },
  {
    id: "icecream", titleFa: "بستنی خوشمزه", emoji: "🍦",
    words: [{ en: "ice cream", fa: "بستنی" }, { en: "cone", fa: "قیف" }, { en: "cherry", fa: "گیلاس" }, { en: "sweet", fa: "شیرین" }],
    regions: [
      R("bg", "پس‌زمینه", "rect", { x: 0, y: 0, width: 400, height: 300 }),
      R("table", "میز", "rect", { x: 0, y: 262, width: 400, height: 38 }),
      R("cone", "قیف", "polygon", { points: "155,170 245,170 200,290" }),
      R("scoop1", "اسکوپ پایین", "circle", { cx: 200, cy: 150, r: 48 }),
      R("scoop2", "اسکوپ وسط", "circle", { cx: 172, cy: 100, r: 38 }),
      R("scoop3", "اسکوپ بالا", "circle", { cx: 228, cy: 100, r: 38 }),
      R("cherry", "گیلاس", "circle", { cx: 200, cy: 52, r: 14 }),
      R("cherryStem", "دم گیلاس", "path", { d: "M200 40 q4 -16 18 -20 l3 5 q-12 4 -15 17 Z" }),
      R("sprinkle1", "ترافل", "rect", { x: 160, y: 140, width: 14, height: 5, rx: 2, transform: "rotate(20 167 142)" }),
      R("sprinkle2", "ترافل", "rect", { x: 222, y: 150, width: 14, height: 5, rx: 2, transform: "rotate(-15 229 152)" }),
      R("sprinkle3", "ترافل", "rect", { x: 190, y: 170, width: 14, height: 5, rx: 2, transform: "rotate(40 197 172)" }),
    ],
  },
];

export const COLORING_PALETTE = [
  "#ef4444", "#f97316", "#f59e0b", "#facc15", "#84cc16", "#22c55e",
  "#14b8a6", "#06b6d4", "#3b82f6", "#6366f1", "#8b5cf6", "#d946ef",
  "#ec4899", "#f43f5e", "#a16207", "#78716c", "#1e293b", "#ffffff",
];