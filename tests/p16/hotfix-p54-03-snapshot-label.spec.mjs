import { test, expect } from '@playwright/test';
import fs from 'node:fs';

// S03 regression test: P54-03 / R-09. The composite snapshot is published under a name that says what
// it measures, with its five inputs and primary weights shown above the chart, and is never called a
// "development" score.

test.beforeEach(async ({ page }) => {
  const local = process.env.KDA_LOCAL_D3;
  if (local) await page.route('**/ajax/libs/d3/**', route => route.fulfill({ contentType: 'application/javascript', body: fs.readFileSync(local, 'utf8') }));
});

test('P54-03: Rankings names the snapshot by what it measures and shows its inputs and weights', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/#/rankings', { waitUntil: 'domcontentloaded' });

  await expect(page.locator('[data-ri-tab="development"]')).toHaveText('Execution & living conditions');
  const method = page.locator('#ri-snapshot-method');
  await expect(method.locator('li')).toHaveCount(5, { timeout: 30_000 });
  await expect(method).toContainText('12.5% weight');
  await expect(method.locator('[data-indicator-code="IND-RENT-BURDEN"]')).toContainText('lower scores higher');
  await expect(method).toContainText('all 5 inputs');
  await expect(page.locator('#ri-development-body tr')).toHaveCount(47);

  const visible = await page.locator('#rankings-results').innerText();
  // The only allowed use is the disclaimer that this is not a comprehensive development index.
  expect(visible.replace(/not a comprehensive development index/gi, '')).not.toMatch(/development (snapshot|score|index)/i);
});

// The CountyIQ panel wording is checked statically in scripts/ui/validate-rankings-insights.mjs.
