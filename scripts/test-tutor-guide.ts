import { test, describe } from "node:test";
import assert from "node:assert/strict";

// smartAnswer calls nextHeroStepNumber(), which reads localStorage.
const store: Record<string, string> = {};
(globalThis as any).localStorage = {
  getItem: (k: string) => (k in store ? store[k] : null),
  setItem: (k: string, v: string) => { store[k] = String(v); },
  removeItem: (k: string) => { delete store[k]; },
  clear: () => { for (const k of Object.keys(store)) delete store[k]; },
};

import { smartAnswer } from "../src/lib/tutor-smart";
import { MISTAKES } from "../src/lib/mistakes";
import {
  learningGuideOverview, DAILY_PLAN, WEEKLY_PLAN,
  PRONUNCIATION_TIPS, VOCAB_STRATEGY, GRAMMAR_STRATEGY,
  WRITING_TIPS, EXAM_TIPS,
} from "../src/lib/learning-guide";

const faD = (x: string) => x.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);

type ListCase = {
  name: string;
  query: string;
  items: string[];
  emoji: string;
  title: string;
  numbered: boolean;
  link: { href: string; label: string };
  chips: string[];
  speakEn?: string;
};

const listCases: ListCase[] = [
  {
    name: "pronunciation tips",
    query: "نکتهٔ تلفظ",
    items: PRONUNCIATION_TIPS,
    emoji: "🗣️",
    title: "نکتهٔ تلفظ",
    numbered: true,
    link: { href: "/pronunciation", label: "تمرین تلفظ 🔊" },
    chips: ["حداقل جفت‌های صدا 🎧", "از من آزمون بگیر 📝", "🃏 تمرین واژه"],
    speakEn: "Practice a little every day.",
  },
  {
    name: "vocabulary strategies",
    query: "نکتهٔ واژه",
    items: VOCAB_STRATEGY,
    emoji: "🃏",
    title: "راهبرد یادگیری واژه",
    numbered: true,
    link: { href: "/flashcards", label: "فلش‌کارت‌ها 🃏" },
    chips: ["یه کلمه یادم بده 🎲", "از من آزمون بگیر 📝", "🧱 ترکیب‌های کاربردی"],
  },
  {
    name: "grammar strategies",
    query: "نکتهٔ گرامر",
    items: GRAMMAR_STRATEGY,
    emoji: "🧠",
    title: "راهبرد یادگیری گرامر",
    numbered: true,
    link: { href: "/grammar", label: "گرامر 🧠" },
    chips: ["🕰️ زمان‌ها", "از من آزمون بگیر 📝", "✍️ تصحیح جمله"],
  },
  {
    name: "writing tips",
    query: "نکتهٔ نوشتن",
    items: WRITING_TIPS,
    emoji: "✍️",
    title: "نکتهٔ نوشتن",
    numbered: true,
    link: { href: "/writing", label: "تمرین نوشتن ✍️" },
    chips: ["قالب ایمیل رسمی ✉️", "✍️ تصحیح جمله", "از من آزمون بگیر 📝"],
  },
  {
    name: "exam tips",
    query: "نکتهٔ آزمون",
    items: EXAM_TIPS,
    emoji: "📝",
    title: "نکتهٔ آزمون",
    numbered: true,
    link: { href: "/mock-exam", label: "آزمون آزمایشی 📋" },
    chips: ["آزمون آزمایشی", "از من آزمون بگیر 📝", "راهنمای کامل یادگیری 📘"],
  },
  {
    name: "daily plan",
    query: "برنامهٔ روزانه کامل",
    items: DAILY_PLAN,
    emoji: "📅",
    title: "برنامهٔ کامل روزانه (روزی ۲۴ دقیقه)",
    numbered: false,
    link: { href: "/beginner", label: "راهنمای صفر تا صد 🚀" },
    chips: ["برنامهٔ هفتگی کامل", "📅 برنامه امروز", "از من آزمون بگیر 📝"],
  },
  {
    name: "weekly plan",
    query: "برنامهٔ هفتگی کامل",
    items: WEEKLY_PLAN,
    emoji: "📅",
    title: "برنامهٔ کامل هفتگی (روزی ۱۵ تا ۳۰ دقیقه)",
    numbered: false,
    link: { href: "/beginner", label: "راهنمای صفر تا صد 🚀" },
    chips: ["برنامهٔ روزانه کامل", "📅 برنامه امروز", "راهنمای کامل یادگیری 📘"],
  },
];

describe("learning-guide tutor intents", () => {
  test("overview returns the complete guide summary", () => {
    const r = smartAnswer("راهنمای کامل یادگیری", {});
    assert.ok(r);
    assert.notEqual(r.noMatch, true);
    assert.equal(r.text, faD(learningGuideOverview()));
    assert.deepEqual(r.link, { href: "/beginner", label: "راهنمای صفر تا صد 🚀" });
    assert.deepEqual(r.chips, ["اشتباهات رایج", "نکته‌های تلفظ", "برنامهٔ روزانه کامل", "برنامهٔ هفتگی کامل"]);
  });

  test("common pitfalls uses the mistakes module", () => {
    const r = smartAnswer("اشتباهات رایج", {});
    assert.ok(r);
    assert.notEqual(r.noMatch, true);
    assert.ok(r.text.startsWith(faD(`🚫 ${MISTAKES.length} اشتباه رایج فارسی‌زبان‌ها — سه نمونه:`)));
    assert.equal(r.link?.href, "/mistakes");
    assert.equal(r.link?.label, `همهٔ ${MISTAKES.length} اشتباه 🚫`);
    assert.deepEqual(r.chips, ["🚫 اشتباه رایج", "از من آزمون بگیر 📝", "🔀 فرق کلمات"]);
  });

  const redirectCases = [
    {
      name: "listening tips redirect",
      query: "نکتهٔ شنیداری",
      text: "🎧 نکته‌های شنیداری در دستهٔ «شنیداری» صفحهٔ نکته‌ها آمده‌اند. یک تمرین کوتاه از همین‌جا شروع کن.",
      link: { href: "/listening", label: "تمرین شنیداری 🎧" },
      chips: ["از من آزمون بگیر 📝", "🎧 حداقل جفت", "راهنمای کامل یادگیری 📘"],
    },
    {
      name: "speaking tips redirect",
      query: "نکتهٔ گفتاری",
      text: "🗣️ نکته‌های گفتاری در دستهٔ «مکالمه» صفحهٔ نکته‌ها آمده‌اند. یک تمرین کوتاه از همین‌جا شروع کن.",
      link: { href: "/speaking", label: "تمرین گفتاری 🗣️" },
      chips: ["🎭 نقش‌بازی", "✍️ تصحیح جمله", "از من آزمون بگیر 📝"],
    },
    {
      name: "reading tips redirect",
      query: "نکتهٔ خواندن",
      text: "📖 نکته‌های خواندن در دستهٔ «خواندن» صفحهٔ نکته‌ها آمده‌اند. یک متن کوتاه از همین‌جا شروع کن.",
      link: { href: "/reading", label: "متن‌های خواندنی 📖" },
      chips: ["متن A2 بخوان 📖", "از من آزمون بگیر 📝", "راهنمای کامل یادگیری 📘"],
    },
  ];

  for (const c of redirectCases) {
    test(c.name + " points to the existing tips page", () => {
      const r = smartAnswer(c.query, {});
      assert.ok(r);
      assert.notEqual(r.noMatch, true);
      assert.equal(r.text, c.text);
      assert.deepEqual(r.link, c.link);
      assert.deepEqual(r.chips, c.chips);
    });
  }

  test("learning-guide regexes do not shadow existing intents", () => {
    const strategy = smartAnswer("راهبرد واژه", {});
    assert.ok(strategy);
    assert.equal(strategy.link?.href, "/strategies");

    const methods = smartAnswer("روش یادگیری", {});
    assert.ok(methods);
    assert.equal(methods.link?.href, "/methods");

    const writing = smartAnswer("تمرین نوشتن", {});
    assert.ok(writing);
    assert.equal(writing.noMatch, true);
    const listening = smartAnswer("تمرین شنیداری", {});
    assert.ok(listening);
    assert.equal(listening.noMatch, true);
  });

  for (const c of listCases) {
    test(c.name + " returns the exact complete reply", () => {
      const r = smartAnswer(c.query, {});
      const heading = c.numbered ? `${c.emoji} ${c.items.length} ${c.title}:` : `${c.emoji} ${c.title}:`;
      const body = c.numbered
        ? c.items.map((t, i) => `${i + 1}. ${t}`).join("\n")
        : c.items.join("\n");
      const expected = faD(`${heading}\n\n${body}`);
      assert.ok(r);
      assert.notEqual(r.noMatch, true);
      assert.equal(r.text, expected);
      assert.deepEqual(r.link, c.link);
      assert.deepEqual(r.chips, c.chips);
      assert.equal(r.speakEn, c.speakEn);
      const lines = r.text.split("\n").map((l) => l.trim()).filter(Boolean);
      assert.equal(lines.length, new Set(lines).size, "reply must not contain duplicate lines");
    });
  }
});
