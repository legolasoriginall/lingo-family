import { test, expect } from "@playwright/test";

test.describe("zero to hero review cards", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/zero-to-hero");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test("completed lesson adds cards to flashcards", async ({ page }) => {
    await page.getByTestId("hero-lesson-complete").click();
    await page.goto("/flashcards");
    await page.getByTestId("flashcards-source-hero").click();
    // At least one hero card should be available after completion.
    await expect(page.locator("text=دورهٔ صفر تاصد")).toBeVisible();
  });
});
