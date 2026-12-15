import { test, expect } from '@playwright/test';
import fs from 'node:fs';

// Offline runs only: KDA_LOCAL_D3=/path/to/d3.min.js serves D3 locally instead of cdnjs.
test.beforeEach(async ({ page }) => {
  const local = process.env.KDA_LOCAL_D3;
  if (local) await page.route('**/ajax/libs/d3/**', route => route.fulfill({ contentType: 'application/javascript', body: fs.readFileSync(local, 'utf8') }));
});

// S03 regression tests: P45-11 (Explore place deep links survive load and reload).

for (const code of ['KEN-C047', 'KEN-C001-CON001']) {
  test(`P45-11: #/explore/${code} keeps the place on load`, async ({ page }) => {
    await page.goto(`/#/explore/${code}?indicator=IND-POPULATION`, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('body')).toHaveAttribute('data-view', 'explore');
    await expect(page.locator('#geo-explorer')).toHaveAttribute('data-geo-state', 'ready', { timeout: 30_000 });
    await page.waitForTimeout(1000);
    await expect.poll(() => page.evaluate(() => location.hash), { timeout: 15_000 }).toContain(`/explore/${code}`);
    expect(await page.evaluate(() => location.hash)).not.toMatch(/\/explore\/KEN(\?|$)/);
  });
}

test('P45-11: legacy #map/<code> links still resolve to the place', async ({ page }) => {
  await page.goto('/#map/KEN-C047', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#geo-explorer')).toHaveAttribute('data-geo-state', 'ready', { timeout: 30_000 });
  await page.waitForTimeout(1000);
  await expect.poll(() => page.evaluate(() => location.hash), { timeout: 15_000 }).toContain('/explore/KEN-C047');
});

test('P45-11: leaving Explore before the map finishes loading is not undone', async ({ page }) => {
  await page.goto('/#/explore/KEN-C047?indicator=IND-POPULATION', { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => { location.hash = '#/data'; });
  await expect(page.locator('body')).toHaveAttribute('data-view', 'data');
  await page.waitForTimeout(4000);
  await expect(page.locator('body')).toHaveAttribute('data-view', 'data');
  expect(await page.evaluate(() => location.hash)).toBe('#/data');
});
