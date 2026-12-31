import { test, expect } from "@playwright/test";
import { HERO_LESSONS } from "../src/lib/hero-course";
import { allLessonQuestions } from "../src/lib/hero-quiz";

const lesson = HERO_LESSONS.find((l) => l.id === "a1-hello")!;
const correctByQuestion = new Map(
  allLessonQuestions(lesson).map((q) => [q.q, q.options[q.answer]]),
);

async function quizQuestionTexts(page: import("@playwright/test").Page) {
  const section = page.locator("section").filter({ has: page.getByRole("heading", { name: /آزمون کوتاه/ }) });
  const items = await section.locator("p.text-sm.font-bold.leading-7").allTextContents();
  return items.map((text) => text.replace(/^[0-9۰-۹]+\.\s*/, "").trim());
}

async function answerAllWrong(page: import("@playwright/test").Page) {
  const section = page.locator("section").filter({ has: page.getByRole("heading", { name: /آزمون کوتاه/ }) });
  const cards = section.locator(".rounded-2xl.border.p-3");
  const count = await cards.count();
  for (let i = 0; i < count; i++) {
    const card = cards.nth(i);
    const qText = (await card.locator("p.text-sm.font-bold.leading-7").textContent())?.replace(/^[0-9۰-۹]+\.\s*/, "").trim() ?? "";
    const correct = correctByQuestion.get(qText);
    const buttons = card.locator("button");
    const buttonCount = await buttons.count();
    for (let j = 0; j < buttonCount; j++) {
      const label = (await buttons.nth(j).textContent())?.trim();
      if (label !== correct) {
        await buttons.nth(j).click();
        await expect(buttons.nth(j)).toBeDisabled();
        break;
      }
    }
  }
  await expect(page.getByRole("button", { name: /آزمون دوباره/ })).toBeVisible();
}

test.describe("zero to hero quiz restart", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/zero-to-hero");
    await page.evaluate(() => localStorage.clear());
    await page.evaluate(() => {
      localStorage.setItem(
        "lf-hero-stats-v1",
        JSON.stringify({ "a1-hello": { correct: 0, total: 3, at: Date.now(), history: [{ correct: 0, total: 3, at: Date.now() }] } }),
      );
      localStorage.setItem("lf-hero-quiz-asked-v1", JSON.stringify({}));
    });
    await page.reload();
  });

  test("restart does not repeat questions until the lesson pool is used", async ({ page }) => {
    const rounds: string[][] = [];

    // wait for stats to load so the quiz is in the right mode
    await expect.poll(async () => (await quizQuestionTexts(page)).length).toBe(3);

    for (let round = 0; round < 2; round++) {
      const questions = await quizQuestionTexts(page);
      expect(questions.length).toBeGreaterThan(0);
      expect(new Set(questions).size).toBe(questions.length);
      rounds.push(questions);

      await answerAllWrong(page);
      await page.waitForTimeout(200);
      await page.getByRole("button", { name: /آزمون دوباره/ }).click();
      await expect(page.getByRole("button", { name: /آزمون دوباره/ })).toBeHidden();
      await expect.poll(async () => {
        const qs = await quizQuestionTexts(page);
        return JSON.stringify(qs);
      }).not.toBe(JSON.stringify(questions));
    }

    const used = rounds.flat();
    expect(new Set(used).size).toBe(used.length);
    expect(used.length).toBe(allLessonQuestions(lesson).length);

    const nextRound = await quizQuestionTexts(page);
    expect(nextRound.length).toBeGreaterThan(0);
    expect(used).toContain(nextRound[0]);
  });
});