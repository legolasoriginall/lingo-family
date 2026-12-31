import { test, expect } from "@playwright/test";

test.describe("zero to hero listening", () => {
  test("shows a listen button for examples", async ({ page }) => {
    await page.goto("/zero-to-hero");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await expect(page.getByTestId("hero-listen-0")).toBeVisible();
  });

  test("active practice checks speed control, correct dictation result, and translation toggle", async ({ page }) => {
    await page.goto("/dictation");
    await page.evaluate(() => localStorage.clear());
    await page.reload();

    // Speed control is selectable before starting (no microphone needed).
    const fastButton = page.getByTestId("dictation-speed-1");
    await fastButton.click();
    await expect(fastButton).toHaveClass(/bg-indigo-600/);

    await page.getByRole("button", { name: /شروع .* جمله/ }).click();
    const input = page.getByTestId("dictation-input");
    await expect(input).toBeVisible();

    const sentence = (await input.getAttribute("data-correct")) ?? "";
    expect(sentence.length).toBeGreaterThan(0);

    // Typing the exact sentence yields a perfect dictation result.
    await input.fill(sentence);
    await page.getByTestId("dictation-check").click();

    await expect(page.getByText("🎉 بی‌عیب! دقیقاً مثل جمله نوشتی.")).toBeVisible();
    await expect(page.getByTestId("dictation-correct-sentence")).toHaveText(sentence);

    // Translation toggle reveals the Persian translation.
    const showTranslation = page.getByTestId("dictation-translation-toggle");
    await showTranslation.click();
    await expect(page.getByTestId("dictation-translation-toggle")).toHaveText(/مخفی کردن ترجمه/);
  });
});
