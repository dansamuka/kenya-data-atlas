import { test, expect } from '@playwright/test';
import fs from 'node:fs';

// Offline runs only: KDA_LOCAL_D3=/path/to/d3.min.js serves D3 locally instead of cdnjs.
test.beforeEach(async ({ page }) => {
  const local = process.env.KDA_LOCAL_D3;
  if (local) await page.route('**/ajax/libs/d3/**', route => route.fulfill({ contentType: 'application/javascript', body: fs.readFileSync(local, 'utf8') }));
});

// S03 regression tests: P45-11 (Explore place deep links survive load and reload).

// County, constituency and ward links (S03 acceptance) in one page: each must survive load and reload.
test('P45-11: county, constituency and ward #/explore links keep the place across reload', async ({ page }) => {
  test.setTimeout(180_000); // three places, each loaded and reloaded
  for (const code of ['KEN-C047', 'KEN-C001-CON001', 'KEN-C001-CON001-W0001']) {
    await page.goto('about:blank');
    await page.goto(`/#/explore/${code}?indicator=IND-POPULATION`, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('body')).toHaveAttribute('data-view', 'explore');
    for (const phase of ['load', 'reload']) {
      if (phase === 'reload') await page.reload({ waitUntil: 'domcontentloaded' });
      await expect(page.locator('#geo-explorer'), `${code} ${phase}`).toHaveAttribute('data-geo-state', 'ready', { timeout: 30_000 });
      await page.waitForTimeout(1000);
      await expect.poll(() => page.evaluate(() => location.hash), { timeout: 15_000, message: `${code} ${phase}` }).toContain(`/explore/${code}`);
    }
  }
});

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
