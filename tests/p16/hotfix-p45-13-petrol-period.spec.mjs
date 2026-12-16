import { test, expect } from '@playwright/test';
import fs from 'node:fs';

// S03 regression test: P45-13 — Nairobi Super Petrol is matched to the same EPRA pricing cycle as
// the other counties in Compare (P44-13 reference-period normalisation).

test.beforeEach(async ({ page }) => {
  const local = process.env.KDA_LOCAL_D3;
  if (local) await page.route('**/ajax/libs/d3/**', route => route.fulfill({ contentType: 'application/javascript', body: fs.readFileSync(local, 'utf8') }));
});

test('P45-13: Compare shows Nairobi Super Petrol for the shared pricing cycle', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/#/compare', { waitUntil: 'domcontentloaded' });
  const strip = page.locator('#compare-place-strip');
  await expect.poll(() => strip.locator('select').evaluateAll(s => s.map(x => x.value)), { timeout: 30_000 }).toContain('Nairobi');
  const row = page.locator('#compare-direct-table tr', { hasText: 'Super Petrol' }).first();
  await expect(row).toBeVisible({ timeout: 20_000 });
  const text = await row.innerText();
  expect(text).not.toContain('No published value');
  expect(text).toContain('214.03');
  expect(text).toContain('15 Aug–14 Sep 2026');
});
