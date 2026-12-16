import { test, expect } from '@playwright/test';
import fs from 'node:fs';

// S04 regression test: P56-06 / P56-01 (R-22). While the Opportunity Finder has no refresh owner and
// its records are past review, it is shown as paused: no programme cards, no application links, no
// programmes in site search, and the archived records stay downloadable.

test.beforeEach(async ({ page }) => {
  const local = process.env.KDA_LOCAL_D3;
  if (local) await page.route('**/ajax/libs/d3/**', route => route.fulfill({ contentType: 'application/javascript', body: fs.readFileSync(local, 'utf8') }));
});

test('P56-06: the finder is paused with archive access, and search lists no programmes', async ({ page }) => {
  await page.goto('/#/countyiq', { waitUntil: 'domcontentloaded' });
  const finder = page.locator('#ciq-opportunity-finder');
  await expect(finder).toHaveAttribute('data-ready', 'paused', { timeout: 30_000 });
  await expect(finder.locator('.opportunity-paused')).toContainText('The Opportunity Finder is paused.');
  expect(await finder.locator('.opportunity-card').count()).toBe(0);
  expect(await finder.locator('.opportunity-apply').count()).toBe(0);
  await expect(finder.locator('[data-opportunity-archive]')).toHaveAttribute('href', 'data/opportunities/opportunity-registry.json');
  // Changing county (countyiq-ux.js re-renders the finder) must not bring programme cards back.
  await page.locator('#ciq-county-select').selectOption('KEN-C041');
  await expect(page.locator('#ciq-county-title')).toHaveText('Siaya');
  await page.waitForTimeout(1500);
  await expect(finder.locator('.opportunity-paused')).toBeVisible();
  expect(await finder.locator('.opportunity-card').count()).toBe(0);

  await page.evaluate(() => { location.hash = '#/'; });
  await page.locator('#atlas-search').fill('Uwezo');
  const results = page.locator('#search-results');
  await expect(results).not.toContainText('Searching the Atlas', { timeout: 15_000 });
  await expect(results).not.toContainText('Opportunity ·');
});
