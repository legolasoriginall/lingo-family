import { test, expect } from "@playwright/test";

test.describe("zero to hero lesson completion", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/zero-to-hero");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test("completes a lesson, shows review note, and can undo", async ({ page }) => {
    const complete = page.getByTestId("hero-lesson-complete");
    await expect(complete).toBeVisible();
    await complete.click();
    await expect(page.getByTestId("hero-review-note")).toBeVisible();
    await expect(complete).toContainText("لغو");
    await complete.click();
    await expect(complete).toContainText("کامل کردم");
  });
});
