import type { Mistake, MistakeCat } from "./mistakes";

const M = (wrong: string, right: string, fa: string, tip: string, cat: MistakeCat): Mistake => ({ wrong, right, fa, tip, cat });

/** ۱۰ اشتباه رایج تازه — مکمل ۸۵ اشتباه فعلی. */
export const MISTAKES_MORE: Mistake[] = [
  M("I am agree with you.", "I agree with you.", "agree خودش فعل است؛ am لازم ندارد.", "agree + with", "گرامر"),
  M("He is more taller than me.", "He is taller than me.", "taller خودش تفضیلی است؛ more اضافه است.", "tall → taller", "گرامر"),
  M("I have a lot of works.", "I have a lot of work.", "work به‌معنی کار غیرقابل شمارش است.", "a lot of work", "واژه و حرف اضافه"),
  M("She is married with Ali.", "She is married to Ali.", "با کسی ازدواج کردن با to می‌آید.", "married to", "واژه و حرف اضافه"),
  M("I am interested for music.", "I am interested in music.", "علاقه‌مند با in می‌آید.", "interested in", "واژه و حرف اضافه"),
  M("We arrived to London.", "We arrived in London.", "رسیدن به شهر با in و به مکان کوچک با at.", "arrive in / arrive at", "واژه و حرف اضافه"),
  M("I want that you help me.", "I want you to help me.", "با want ساختار «want + کس + to + فعل» است.", "want somebody to do", "ساختار جمله"),
  M("It is very difficult for me to understand that you say.", "It is very difficult for me to understand what you say.", "برای «چه چیزی» از what استفاده کن، نه that.", "what you say", "ساختار جمله"),
  M("He don't have any money.", "He doesn't have any money.", "سوم شخص مفرد: doesn't.", "he doesn't", "گرامر"),
  M("I didn't saw him yesterday.", "I didn't see him yesterday.", "بعد از didn't فعل ساده می‌آید.", "didn't + base form", "گرامر"),
];
