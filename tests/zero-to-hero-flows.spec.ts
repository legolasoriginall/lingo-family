import { test, expect } from "@playwright/test";
import { HERO_LESSONS } from "../src/lib/hero-course";
import { allLessonQuestions } from "../src/lib/hero-quiz";

test.describe("zero to hero lesson completion and undo", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/zero-to-hero");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await expect(page.getByTestId("hero-lesson-complete")).toBeVisible();
  });

  test("complete then undo a lesson", async ({ page }) => {
    const completeBtn = page.getByTestId("hero-lesson-complete");
    await expect(completeBtn).toHaveText(/درس را کامل کردم/);
    await completeBtn.click();
    await expect(completeBtn).toHaveText(/این درس را کامل کردی/);

    await completeBtn.click();
    await expect(completeBtn).toHaveText(/درس را کامل کردم/);
  });
});

test.describe("zero to hero example and listen UI", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/zero-to-hero");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await expect(page.getByTestId("hero-lesson-complete")).toBeVisible();
  });

  test("example text and listen/say buttons are visible", async ({ page }) => {
    await expect(page.getByText("Hi, I am Sara. I am a student.")).toBeVisible();
    await expect(page.getByRole("button", { name: "🔊 گوش بده" }).first()).toBeVisible();
    await expect(page.getByTestId("hero-listen-0")).toBeVisible();
  });
});

test.describe("zero to hero review card add and remove", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/zero-to-hero");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await expect(page.getByTestId("hero-lesson-complete")).toBeVisible();
  });

  test("completing a lesson adds review words and undo removes them", async ({ page }) => {
    await page.getByTestId("hero-lesson-complete").click();
    await expect.poll(async () =>
      page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem("lf_hero_review_words") || "{}")).length),
    ).toBeGreaterThan(0);

    await page.getByTestId("hero-lesson-complete").click();
    await expect.poll(async () =>
      page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem("lf_hero_review_words") || "{}")).length),
    ).toBe(0);
  });

  test("flashcards hero filter shows added cards", async ({ page }) => {
    await page.getByTestId("hero-lesson-complete").click();
    await expect.poll(async () =>
      page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem("lf_hero_review_words") || "{}")).length),
    ).toBeGreaterThan(0);

    await page.goto("/flashcards?hero=1");
    await expect(page.getByRole("button", { name: "🏆 دورهٔ صفر تا صد" })).toBeVisible();
    await page.getByTestId("flashcards-source-hero").click();
    await expect(page.getByText("دورهٔ صفر تاصد")).toBeVisible();
    await expect(page.getByText(/friend|name|teacher|student/i).first()).toBeVisible();
  });
});

test.describe("tutor progress reply", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/tutor");
    await page.evaluate(() => {
      localStorage.clear();
      localStorage.setItem("lf-hero-course-v1", JSON.stringify({ "a1-hello": true }));
      localStorage.setItem("lf-hero-stats-v1", JSON.stringify({ "a1-hello": { correct: 2, total: 4, at: Date.now() } }));
    });
    await page.reload();
    await expect(page.getByPlaceholder(/از استاد بپرس/)).toBeVisible();
  });

  test("progress question gets a zero-to-hero reply", async ({ page }) => {
    const input = page.getByPlaceholder(/از استاد بپرس/);
    await input.fill("پیشرفت من در دوره");
    await page.getByRole("button", { name: "➤" }).click();
    await expect(page.getByText(/دورهٔ صفر تا صد/).first()).toBeVisible({ timeout: 10000 });
  });
});

test.describe("zero to hero shared review word undo", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/zero-to-hero");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await expect(page.getByTestId("hero-lesson-complete")).toBeVisible();
  });

  test("undoing one completed lesson keeps a shared review word while another completed lesson uses it", async ({ page }) => {
    // complete first lesson (a1-hello)
    await page.getByTestId("hero-lesson-complete").click();
    await expect(page.getByTestId("hero-lesson-complete")).toHaveText(/این درس را کامل کردی/);

    // open second lesson (a1-alphabet) and complete it
    await page.getByRole("button", { name: /الفبا و صداها/ }).click();
    await expect(page.getByRole("heading", { name: "الفبا و صداها" })).toBeVisible();
    await page.getByTestId("hero-lesson-complete").click();
    await expect(page.getByTestId("hero-lesson-complete")).toHaveText(/این درس را کامل کردی/);

    const hasName = async () =>
      page.evaluate(() => {
        const stored = JSON.parse(localStorage.getItem("lf_hero_review_words") || "{}");
        return Object.keys(stored).some((k) => (stored[k].en || "").toLowerCase() === "name");
      });

    await expect.poll(hasName).toBeTruthy();

    // undo the first lesson (a1-hello)
    await page.getByRole("button", { name: /سلام و معرفی/ }).click();
    await expect(page.getByRole("heading", { name: "سلام و معرفی" })).toBeVisible();
    await page.getByTestId("hero-lesson-complete").click();
    await expect(page.getByTestId("hero-lesson-complete")).toHaveText(/درس را کامل کردم/);

    await expect.poll(hasName).toBeTruthy();

    // undo the second lesson too -> shared word removed
    await page.getByRole("button", { name: /الفبا و صداها/ }).click();
    await expect(page.getByRole("heading", { name: "الفبا و صداها" })).toBeVisible();
    await page.getByTestId("hero-lesson-complete").click();
    await expect(page.getByTestId("hero-lesson-complete")).toHaveText(/درس را کامل کردم/);
    await expect.poll(hasName).toBeFalsy();
  });
});

test.describe("tutor zero-to-hero adaptive quiz", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/tutor");
    await page.evaluate(() => {
      localStorage.clear();
      localStorage.setItem("lf-hero-course-v1", JSON.stringify({ "a1-hello": true }));
      localStorage.setItem("lf-hero-stats-v1", JSON.stringify({ "a1-hello": { correct: 1, total: 4, at: Date.now() } }));
      localStorage.setItem("lf_hero_review_words", JSON.stringify({
        "hero:name": { en: "name", fa: "نام", ph: "", exEn: "My name is Reza", emoji: "⭐", lessonId: "a1-hello", lessonIds: ["a1-hello"], leitnerKey: "hero:name" }
      }));
      localStorage.setItem("lf_leitner", JSON.stringify({ "hero:name": { box: 0, next: 0 } }));
    });
    await page.reload();
    await expect(page.getByPlaceholder(/از استاد بپرس/)).toBeVisible();
  });

  test("tutor starts an adaptive quiz", async ({ page }) => {
    const input = page.getByPlaceholder(/از استاد بپرس/);
    await input.fill("آزمون تطبیقی");
    await page.getByRole("button", { name: "➤" }).click();
    await expect(page.getByText(/سوال 1 از 5/)).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole("button", { name: /۱\./ }).first()).toBeVisible();
  });
});

test.describe("zero to hero level unlock", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/zero-to-hero");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await expect(page.getByTestId("hero-lesson-complete")).toBeVisible();
  });

  test("completing all lessons in a level does not unlock the next level before exam", async ({ page }) => {
    await page.evaluate(() => {
      const lessons = ["a1-hello", "a1-alphabet", "a1-numbers", "a1-family", "a1-colors-objects"];
      const progress: Record<string, boolean> = {};
      for (const id of lessons) progress[id] = true;
      localStorage.setItem("lf-hero-course-v1", JSON.stringify(progress));
    });
    await page.reload();

    const a2Btn = page.getByRole("button", { name: /A2 — پایه/ });
    await expect(a2Btn).toBeVisible();
    await expect(a2Btn).toBeDisabled();
    await expect(a2Btn).toContainText("🔒");
  });

  test("level exam button appears when all lessons in level are complete", async ({ page }) => {
    await page.evaluate(() => {
      const lessons = ["a1-hello", "a1-alphabet", "a1-numbers", "a1-family", "a1-colors-objects"];
      const progress: Record<string, boolean> = {};
      for (const id of lessons) progress[id] = true;
      localStorage.setItem("lf-hero-course-v1", JSON.stringify(progress));
    });
    await page.reload();

    await expect(page.getByRole("button", { name: "🏅 آزمون پایان سطح A1" })).toBeVisible();
  });
});

test.describe("zero to hero practice answer reveal", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/zero-to-hero");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await expect(page.getByTestId("hero-lesson-complete")).toBeVisible();
  });

  test("practice answer can be revealed", async ({ page }) => {
    const input = page.getByPlaceholder("پاسخ انگلیسی...").first();
    await input.fill("am");
    await page.getByRole("button", { name: "نمایش پاسخ" }).first().click();
    await expect(page.getByText(/پاسخ نمونه:/).first()).toBeVisible();
    await expect(page.getByText(/am — راهنما/).first()).toBeVisible();
  });
});

test.describe("zero to hero complete, review, undo, restart quiz", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/zero-to-hero");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await expect(page.getByTestId("hero-lesson-complete")).toBeVisible();
  });

  test("complete lesson, review words appear, undo, restart quiz", async ({ page }) => {
    const lesson = HERO_LESSONS[0];
    const correctByQuestion = new Map(
      allLessonQuestions(lesson).map((q) => [q.q, q.options[q.answer]]),
    );

    // complete the lesson
    await page.getByTestId("hero-lesson-complete").click();
    await expect(page.getByTestId("hero-lesson-complete")).toHaveText(/این درس را کامل کردی/);

    await expect.poll(async () =>
      page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem("lf_hero_review_words") || "{}")).length),
    ).toBeGreaterThan(0);

    // words appear in flashcards (hero filter)
    await page.goto("/flashcards?hero=1");
    await page.getByTestId("flashcards-source-hero").click();
    await expect(page.getByText("دورهٔ صفر تاصد")).toBeVisible();

    // undo the lesson
    await page.goto("/zero-to-hero");
    await page.waitForLoadState("networkidle");
    await expect(page.getByTestId("hero-lesson-complete")).toBeVisible();
    await page.getByTestId("hero-lesson-complete").click();
    await expect(page.getByTestId("hero-lesson-complete")).toHaveText(/درس را کامل کردم/);
    await expect.poll(async () =>
      page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem("lf_hero_review_words") || "{}")).length),
    ).toBe(0);

    // restart adaptive quiz: answer all wrong then restart
    const quizHeading = page.getByRole("heading", { name: "📝 آزمون کوتاه" });
    await expect(quizHeading).toBeVisible();
    const section = page.locator("section").filter({ has: quizHeading });

    const questionCards = section.locator("div.rounded-2xl.border.p-3").filter({ has: page.locator("p.text-sm.font-bold.leading-7") });
    await expect(questionCards).toHaveCount(lesson.quiz.length);

    const count = await questionCards.count();
    for (let i = 0; i < count; i++) {
      const card = questionCards.nth(i);
      const qText = ((await card.locator("p.text-sm.font-bold.leading-7").textContent()) || "")
        .replace(/^[0-9۰-۹]+\.?\s*/, "")
        .trim();
      const correct = correctByQuestion.get(qText);
      const options = card.locator("button");
      const optionCount = await options.count();
      let clicked = false;
      for (let j = 0; j < optionCount; j++) {
        const label = ((await options.nth(j).textContent()) || "").trim();
        if (correct && label !== correct) {
          await options.nth(j).click();
          clicked = true;
          break;
        }
      }
      if (!clicked && optionCount > 0) await options.nth(0).click();
    }

    const restart = page.getByTestId("hero-quiz-restart");
    await expect(restart).toBeVisible();
    await restart.click();
    await expect(section.locator("p.text-sm.font-bold.leading-7").first()).toBeVisible();
    await expect(restart).not.toBeVisible();
  });
});
