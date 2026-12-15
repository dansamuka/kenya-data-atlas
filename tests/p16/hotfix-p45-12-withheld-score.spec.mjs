import { test, expect } from '@playwright/test';
import fs from 'node:fs';

// S03 regression test: P45-12 — a withheld fiscal score is shown as withheld, never as 0,
// and is listed after every scored county.

test.beforeEach(async ({ page }) => {
  const local = process.env.KDA_LOCAL_D3;
  if (local) await page.route('**/ajax/libs/d3/**', route => route.fulfill({ contentType: 'application/javascript', body: fs.readFileSync(local, 'utf8') }));
});

test('P45-12: Narok is not scored as zero in Administration scorecards', async ({ page }) => {
  await page.goto('/#/rankings', { waitUntil: 'domcontentloaded' });
  await page.locator('[data-ri-tab="administration"]').click();
  const rows = page.locator('#ri-administration-body tr');
  await expect(rows).toHaveCount(47, { timeout: 20_000 });
  const texts = await rows.allInnerTexts();
  const narokIndex = texts.findIndex(t => t.includes('Narok'));
  expect(narokIndex).toBeGreaterThanOrEqual(0);
  expect(texts[narokIndex]).toContain('Not scored');
  expect(texts[narokIndex]).not.toMatch(/\t0\.0\t|\b0\.0\b/);
  const scored = texts.map((t, i) => (/^#\d+/.test(t.trim()) ? i : -1)).filter(i => i >= 0);
  expect(Math.max(...scored)).toBeLessThan(narokIndex);
});
