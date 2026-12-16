import { test, expect } from '@playwright/test';
import fs from 'node:fs';

// S03 regression tests: P45-15 — the global tooltip closes on navigation, and Explore shows one High-contrast toggle.

test.beforeEach(async ({ page }) => {
  const local = process.env.KDA_LOCAL_D3;
  if (local) await page.route('**/ajax/libs/d3/**', route => route.fulfill({ contentType: 'application/javascript', body: fs.readFileSync(local, 'utf8') }));
});

test('P45-15: an open tooltip closes when the route changes', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/#/rankings', { waitUntil: 'domcontentloaded' });
  const target = page.locator('main [data-view="rankings"] [data-v2-tooltip]:visible').first();
  await expect(target).toBeVisible({ timeout: 20_000 });
  // Open it through the focusin handler the keyboard path uses. A bubbling focusin is dispatched directly
  // because headless Firefox does not deliver focus events from el.focus() to an unfocused window, and a
  // real hover would let the pointer close the tip and hide the bug.
  await target.evaluate(el => el.dispatchEvent(new FocusEvent('focusin', { bubbles: true })));
  const tip = page.locator('#kda-v2-tooltip');
  await expect(tip).toBeVisible();
  const staleText = await tip.innerText();
  // Navigate with the keyboard-equivalent route change while the pointer stays where it was.
  await page.evaluate(() => { location.hash = '#/'; });
  await expect(page.locator('body')).toHaveAttribute('data-view', 'home');
  // The Rankings tooltip must not survive on Home (a new hover target on Home may legitimately open its own).
  await expect.poll(async () => (await tip.isHidden()) || (await tip.innerText()) !== staleText).toBe(true);
});

test('P45-15: Explore renders exactly one High-contrast map toggle and it applies', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/#/explore', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#geo-explorer')).toHaveAttribute('data-geo-state', 'ready', { timeout: 30_000 });
  await page.waitForTimeout(1500);
  const toggles = page.getByRole('button', { name: 'High-contrast map' });
  await expect(toggles).toHaveCount(1);
  await toggles.click();
  await expect(page).toHaveURL(/highContrast=1/);
  await expect(page.locator('#geo-explorer .geo-map-panel')).toHaveClass(/viz-map-contrast/);
});
