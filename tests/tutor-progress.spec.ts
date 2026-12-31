import { test, expect } from "@playwright/test";

test.describe("tutor progress replies", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/tutor");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test("replies with zero-to-hero progress", async ({ page }) => {
    await page.getByTestId("tutor-input").fill("پیشرفت دورهٔ صفر تا صد");
    await page.getByTestId("tutor-send").click();
    await expect(page.getByTestId("tutor-message").last()).toContainText("دورهٔ صفر تا صد");
  });
});
