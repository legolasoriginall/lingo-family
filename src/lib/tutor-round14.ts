/**
 * دور چهاردهم معلم هوشمند — پاسخ به پرسش‌های واژه‌ای که قبلاً به جست‌وجوی عمومی می‌رفتند:
 * «متضاد/مخالف X»، «مترادف/هم‌معنی X» و «جمعِ X / plural of X».
 * ورودی‌ها در ابتدای smartAnswer (قبل از جست‌وجوی واژه) صدا زده می‌شوند.
 */
import { findAntonymPair } from "./tutor";
import type { TutorReplyFull } from "./tutor";

export const SYNONYMS: [string, string, string][] = [
  ["big", "large", "بزرگ"], ["small", "little", "کوچک"], ["happy", "glad", "خوشحال"],
  ["sad", "unhappy", "ناراحت"], ["fast", "quick", "سریع"], ["smart", "clever", "باهوش"],
  ["begin", "start", "شروع کردن"], ["end", "finish", "تمام کردن"], ["beautiful", "pretty", "زیبا"],
  ["angry", "mad", "عصبانی"], ["rich", "wealthy", "ثروتمند"], ["buy", "purchase", "خریدن"],
  ["help", "assist", "کمک کردن"], ["answer", "reply", "پاسخ دادن"], ["choose", "pick", "انتخاب کردن"],
  ["difficult", "hard", "سخت"], ["easy", "simple", "آسان"], ["correct", "right", "درست"],
  ["wrong", "incorrect", "نادرست"], ["famous", "well-known", "معروف"], ["maybe", "perhaps", "شاید"],
  ["ill", "sick", "بیمار"], ["gift", "present", "هدیه"], ["couch", "sofa", "مبل"],
  ["movie", "film", "فیلم"], ["kid", "child", "بچه"], ["fix", "repair", "تعمیر کردن"],
  ["almost", "nearly", "تقریباً"],
];

const IRREGULAR_PLURALS: Record<string, string> = {
  man: "men", woman: "women", child: "children", foot: "feet", tooth: "teeth",
  mouse: "mice", goose: "geese", person: "people", ox: "oxen",
  fish: "fish", sheep: "sheep", deer: "deer", species: "species", series: "series",
};

const F_TO_VES = new Set(["leaf", "loaf", "wolf", "knife", "wife", "life", "thief", "shelf", "half", "calf", "elf", "self"]);
const O_TO_ES = new Set(["potato", "tomato", "hero", "echo", "veto"]);

function makePlural(w: string): { plural: string; rule: string } {
  const t = w.toLowerCase();
  if (IRREGULAR_PLURALS[t]) return { plural: IRREGULAR_PLURALS[t], rule: "این واژه جمعِ بی‌قاعده دارد — باید حفظش کنی!" };
  if (/(s|x|z|ch|sh)$/.test(t)) return { plural: t + "es", rule: "واژه‌هایی که به s/x/z/ch/sh ختم می‌شوند، es می‌گیرند." };
  if (/[^aeiou]y$/.test(t)) return { plural: t.slice(0, -1) + "ies", rule: "حرف بی‌صدا + y: y حذف و ies اضافه می‌شود (baby → babies)." };
  if (F_TO_VES.has(t)) return { plural: t.replace(/f$/, "") + "ves", rule: "این واژه‌های f-دار، f را به ves تبدیل می‌کنند (leaf → leaves)." };
  if (/fe$/.test(t)) return { plural: t.slice(0, -2) + "ves", rule: "پایانهٔ fe به ves تبدیل می‌شود (knife → knives)." };
  if (O_TO_ES.has(t)) return { plural: t + "es", rule: "این واژه‌های o-دار es می‌گیرند (potato → potatoes)؛ ولی photo → photos." };
  return { plural: t + "s", rule: "قاعدهٔ اصلی: فقط یک s به آخر واژه اضافه کن." };
}

/** استخراج واژهٔ هدف از پرسش (انگلیسی یا فارسیِ باقی‌مانده). */
function target(raw: string, trigger: RegExp): string {
  const en = raw.toLowerCase().match(/[a-z][a-z'-]{1,}/g);
  if (en?.length) return en[en.length - 1];
  return raw.replace(trigger, "").replace(/[؟?!.،]/g, "").trim();
}

export function tutorRound14(raw: string): TutorReplyFull | null {
  const q = raw.trim();
  if (!q) return null;

  // ── متضاد ──
  if (/متضاد|مخالف|opposite/i.test(q) && !/آزمون|کوییز|quiz|تست|امتحان/i.test(q)) {
    const t = target(q, /متضاد|مخالف|opposite|ِ|را|چیست|چیه|یعنی|کلمهٔ?|واژهٔ?|the|of|what|is/gi);
    const p = t ? findAntonymPair(t) : null;
    if (p) {
      return {
        text: `↔️ متضاد:\n${p[0]} (${p[1]}) ↔ ${p[2]} (${p[3]})\n\nمثال:\n• The box is big, but the bag is small.\n  جعبه بزرگ است، ولی کیف کوچک است.\n\n💡 متضادها را جفت‌جفت یاد بگیر — حافظهٔ مقایسه‌ای قوی‌تر است!`,
        speakEn: `${p[0]} and ${p[2]}`,
        link: { href: "/vocabulary", label: "واژه‌نامه 📖" },
        chips: ["آزمون متضاد 📝", "مترادف‌ها 🔁", "یه کلمه دیگه 🎲"],
        ctx: null,
      };
    }
    return {
      text: `🤔 متضاد «${t || "…"}» را در فهرست جفت‌هایم ندارم. چند متضاد پرکاربرد:\n${[["big", "small", "بزرگ/کوچک"], ["hot", "cold", "داغ/سرد"], ["happy", "sad", "خوشحال/ناراحت"], ["fast", "slow", "سریع/آهسته"], ["open", "closed", "باز/بسته"]].map((x) => `• ${x[0]} ↔ ${x[1]} (${x[2]})`).join("\n")}\n\nواژهٔ دیگری بپرس یا «آزمون متضاد» بگو!`,
      chips: ["آزمون متضاد 📝", "یه کلمه دیگه 🎲"],
      ctx: null,
    };
  }

  // ── مترادف ──
  if (/مترادف|هم.?معنی|synonym/i.test(q) && !/آزمون|کوییز|quiz|تست|امتحان/i.test(q)) {
    const t = target(q, /مترادف|هم.?معنی|synonym|ِ|را|چیست|چیه|یعنی|کلمهٔ?|واژهٔ?|the|of|what|is/gi).toLowerCase();
    const hit = SYNONYMS.find((s) => s[0] === t || s[1] === t);
    if (hit) {
      return {
        text: `🔁 مترادف:\n${hit[0]} ≈ ${hit[1]} (هر دو: ${hit[2]})\n\nمثال:\n• It's a big house. = It's a large house.\n  خانهٔ بزرگی است.\n\n💡 مترادف‌ها متن را متنوع می‌کنند؛ در نوشتن به‌جای تکرار، مترادف به کار ببر.`,
        speakEn: `${hit[0]}, ${hit[1]}`,
        chips: ["متضادها ↔️", "واژهٔ پیشرفته یادم بده 🎓", "یه کلمه دیگه 🎲"],
        ctx: null,
      };
    }
    return {
      text: `🤔 مترادف «${t || "…"}» را در فهرستم ندارم. چند مترادف پرکاربرد:\n${SYNONYMS.slice(0, 6).map((s) => `• ${s[0]} ≈ ${s[1]} (${s[2]})`).join("\n")}\n\nواژهٔ دیگری بپرس!`,
      chips: ["متضادها ↔️", "یه کلمه دیگه 🎲"],
      ctx: null,
    };
  }

  // ── جمع بستن ──
  if (/جمع|plural/i.test(q) && !/آزمون|کوییز|quiz|تست|جمعیت|امتحان/i.test(q)) {
    const t = target(q, /جمع|plural|ِ|را|چیست|چیه|یعنی|کلمهٔ?|واژهٔ?|بستن|بند|the|of|what|is|how|do|you|say/gi).toLowerCase();
    if (t && /^[a-z'-]{2,}$/.test(t)) {
      const { plural, rule } = makePlural(t);
      return {
        text: `📚 جمعِ ${t} → ${plural}\n\n📏 قاعده: ${rule}\n\nمثال:\n• I have two ${plural}.\n  من دو ${t} دارم.\n\n💡 جمع‌های بی‌قاعدهٔ مهم: man→men، child→children، foot→feet، tooth→teeth، mouse→mice، person→people.`,
        speakEn: `one ${t}, two ${plural}`,
        link: { href: "/grammar", label: "مرجع گرامر 🧠" },
        chips: ["مفرد و جمع 📚", "از من آزمون بگیر 📝", "یه کلمه دیگه 🎲"],
        ctx: null,
      };
    }
    return {
      text: "📚 برای جمع بستن، واژهٔ انگلیسی را بگو؛ مثلاً «جمع book» یا «plural of child».\nقاعده‌های اصلی:\n• بیشتر واژه‌ها: +s (book → books)\n• پایان s/x/ch/sh: +es (box → boxes)\n• بی‌صدا + y: ies (baby → babies)\n• بی‌قاعده: child → children، foot → feet",
      chips: ["از من آزمون بگیر 📝", "🧠 مرجع گرامر"],
      ctx: null,
    };
  }

  return null;
}