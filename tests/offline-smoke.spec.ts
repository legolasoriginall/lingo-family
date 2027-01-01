import { test, expect } from "@playwright/test";

test.describe("offline smoke", () => {
  test("cached home page renders offline without broken images", async ({ page, context }) => {
    // First load online so the service worker installs and precaches "/".
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.evaluate(() => navigator.serviceWorker.ready);

    // Give the precache a moment to finish.
    await page.waitForTimeout(1000);

    // Go fully offline and reload.
    await context.setOffline(true);
    await page.reload();
    await page.waitForLoadState("domcontentloaded");

    // The page should still render meaningful content (not the offline fallback error).
    const bodyText = await page.locator("body").innerText();
    expect(bodyText.trim().length).toBeGreaterThan(50);

    // No broken images: a broken image has complete === true but naturalWidth === 0.
    const broken = await page.evaluate(() =>
      Array.from(document.querySelectorAll("img")).filter(
        (img) => img.complete && img.naturalWidth === 0
      ).length
    );
    expect(broken).toBe(0);

    await context.setOffline(false);
  });
});