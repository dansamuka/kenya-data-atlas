import { test, expect } from '@playwright/test';
import fs from 'node:fs';

// S03 regression test: P45-07 (a malformed URL must not wedge the router).
// Uses the Data view so the test does not race the asynchronous Explore map boot (fixed in P45-11).

// Offline runs only: KDA_LOCAL_D3=/path/to/d3.min.js serves D3 locally instead of cdnjs.
test.beforeEach(async ({ page }) => {
  const local = process.env.KDA_LOCAL_D3;
  if (local) await page.route('**/ajax/libs/d3/**', route => route.fulfill({ contentType: 'application/javascript', body: fs.readFileSync(local, 'utf8') }));
});

async function trackErrors(page) {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  return errors;
}

test('P45-07: a malformed URL does not wedge navigation', async ({ page }) => {
  const errors = await trackErrors(page);
  await page.goto('/#/rankings', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('body')).toHaveAttribute('data-view', 'rankings');
  await page.evaluate(() => { location.hash = '#/data/%E0%A4%A'; });
  await page.waitForTimeout(500);
  await page.evaluate(() => { location.hash = '#/compare'; });
  await expect(page.locator('body')).toHaveAttribute('data-view', 'compare');
  await expect(page.locator('[data-view="compare"]:not([hidden])').first()).toBeVisible();
  expect(errors.filter(m => /URI malformed|URIError/.test(m))).toEqual([]);
});

test('P45-07: opening a malformed URL directly still renders and recovers', async ({ page }) => {
  const errors = await trackErrors(page);
  await page.goto('/#/data/%E0%A4%A', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('body')).toHaveAttribute('data-view', 'data');
  await page.evaluate(() => { location.hash = '#/compare'; });
  await expect(page.locator('body')).toHaveAttribute('data-view', 'compare');
  expect(errors.filter(m => /URI malformed|URIError/.test(m))).toEqual([]);
});
