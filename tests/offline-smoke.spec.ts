import { test, expect } from "@playwright/test";

// A static asset listed in the service worker CORE precache list.
const PRECACHE_ASSET = "/fonts/vazirmatn.css";

test.describe("offline smoke", () => {
  test("cached home page renders offline without broken images", async ({ page, context }) => {
    // Precache polling can take a few seconds on a slow CI runner.
    test.setTimeout(90_000);
    // First load online so the service worker installs and precaches "/".
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Wait until the service worker is installed, activated, and controlling
    // this page.
    await page.evaluate(async () => {
      if (!("serviceWorker" in navigator)) throw new Error("no service worker support");
      await navigator.serviceWorker.ready;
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
    });

    // Wait deterministically for precache completion: poll the Cache API
    // until a known CORE asset is stored with an OK response.
    await expect
      .poll(
        async () =>
          page.evaluate(async (asset) => {
            if (!("caches" in window)) return false;
            const hit = await caches.match(new URL(asset, location.href).href);
            return !!hit && hit.ok;
          }, PRECACHE_ASSET),
        { timeout: 30_000, intervals: [100, 200, 500, 1000] }
      )
      .toBe(true);

    // Go fully offline. A known precached asset must still respond offline
    // through the service worker before we reload.
    await context.setOffline(true);
    const assetOkOffline = await page.evaluate(async (asset) => {
      try {
        const res = await fetch(new URL(asset, location.href).href);
        return res.ok;
      } catch {
        return false;
      }
    }, PRECACHE_ASSET);
    expect(assetOkOffline).toBe(true);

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
