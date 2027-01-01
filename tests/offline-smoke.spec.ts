import { test, expect } from "@playwright/test";

test.describe("offline smoke", () => {
  test("cached home page renders offline without broken images", async ({ page, context }) => {
    // First load online so the service worker installs and precaches "/".
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Wait until the service worker is installed, activated, and controlling
    // this page (precache of CORE, including "/", has finished by then).
    await page.evaluate(async () => {
      if (!("serviceWorker" in navigator)) throw new Error("no service worker support");
      const reg = await navigator.serviceWorker.ready;
      // Ensure the page is controlled by the new worker.
      if (!navigator.serviceWorker.controller) {
        await new Promise<void>((resolve) => {
          const onControllerChange = () => {
            navigator.serviceWorker.removeEventListener("controllerchange", onControllerChange);
            resolve();
          };
          navigator.serviceWorker.addEventListener("controllerchange", onControllerChange);
        });
      }
      // Give precache a brief moment to settle.
      await new Promise((r) => setTimeout(r, 500));
      void reg;
    });

    // Go fully offline and reload.
    await context.setOffline(true);
    await page.reload();
    await page.waitForLoadState("domcontentloaded");

    // The page should still render meaningful content (not a broken shell).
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