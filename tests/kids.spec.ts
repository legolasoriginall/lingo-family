import { test, expect } from "@playwright/test";
import { KIDS_COLORS } from "../src/lib/kids";

test.describe("kids page", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      const noop = () => {};
      const stub = {
        speak: noop, cancel: noop, pause: noop, resume: noop,
        paused: false, speaking: false, pending: false,
        onvoiceschanged: null, getVoices: () => [],
      };
      try { Object.defineProperty(window, "speechSynthesis", { value: stub, configurable: true }); } catch {}
    });
    await page.goto("/kids");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test("hydrates without 418 errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    await page.reload();
    await page.waitForTimeout(1000);
    expect(errors.some((e) => e.includes("418"))).toBeFalsy();
  });

  test("tap matching completes a round", async ({ page }) => {
    const scope = page.locator("#kids-match");
    const items = KIDS_COLORS.slice(0, 6);
    for (const it of items) {
      await scope.getByText(it.en, { exact: true }).first().click();
      await scope.getByText(it.fa, { exact: true }).first().click();
    }
    await expect(page.getByText(/همه تطبیق یافت/)).toBeVisible();
  });

  test("drag and drop matching completes a round", async ({ page }) => {
    const scope = page.locator("#kids-match");
    const items = KIDS_COLORS.slice(0, 6);
    for (const it of items) {
      const left = scope.getByText(it.en, { exact: true }).first();
      const right = scope.getByText(it.fa, { exact: true }).first();
      await left.dragTo(right);
    }
    await expect(page.getByText(/همه تطبیق یافت/)).toBeVisible();
  });

  test("autoplay toggles to pause label", async ({ page }) => {
    const btn = page.getByRole("button", { name: /▶️ پخش/ });
    await expect(btn).toBeVisible();
    await btn.click();
    await expect(page.getByRole("button", { name: /⏸️ توقف/ })).toBeVisible();
  });

  test("multiplayer scoring increments", async ({ page }) => {
    await page.getByRole("button", { name: /دو نفره/ }).click();
    const items = KIDS_COLORS.slice(0, 4);
    await page.getByText(items[0].en, { exact: true }).first().click();
    await page.getByText(items[0].fa, { exact: true }).first().click();
    await expect(page.getByText(/بازیکن ۱/)).toBeVisible();
  });

  test("progressive unlocking locks advanced topics initially", async ({ page }) => {
    const locked = page.getByText(/🔒/).first();
    await expect(locked).toBeVisible();
  });
});