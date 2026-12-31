import { test, expect } from "@playwright/test";
import { HERO_LESSONS } from "../src/lib/hero-course";

test.describe("zero-to-hero level exam", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/zero-to-hero");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test("level exam button opens the exam", async ({ page }) => {
    // دکمهٔ آزمون فقط وقتی نشان داده می‌شود که همهٔ درس‌های سطح کامل شده باشند.
    await page.evaluate((lessonIds) => {
      const progress: Record<string, boolean> = {};
      for (const id of lessonIds) progress[id] = true;
      localStorage.setItem("lf-hero-course-v1", JSON.stringify(progress));
    }, HERO_LESSONS.filter((l) => l.level === "A1").map((l) => l.id));
    await page.reload();

    const examButton = page.getByRole("button", { name: /آزمون پایان سطح A1/ });
    await expect(examButton).toBeVisible();
    await examButton.click();
    await expect(page.getByRole("heading", { name: /آزمون پایان سطح A1/ })).toBeVisible();
  });
});
