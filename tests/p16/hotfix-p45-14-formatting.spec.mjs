import { test, expect } from '@playwright/test';
import fs from 'node:fs';

// S03 regression tests: P45-14 — published precision, unit-aware changes and hero unit chip.

test.beforeEach(async ({ page }) => {
  const local = process.env.KDA_LOCAL_D3;
  if (local) await page.route('**/ajax/libs/d3/**', route => route.fulfill({ contentType: 'application/javascript', body: fs.readFileSync(local, 'utf8') }));
});

const card = (page, code) => page.locator(`#pulse-grid .metric-card[data-series-code="${code}"]`);

test('P45-14: Pulse cards keep published precision and show changes in the right unit', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/#/', { waitUntil: 'domcontentloaded' });
  await expect(card(page, 'KDA-CBR-KEN')).toBeAttached({ timeout: 20_000 });
  expect((await card(page, 'KDA-CBR-KEN').locator('strong').textContent()).trim()).toBe('8.75%');
  expect(await card(page, 'KDA-CPI-YOY-KEN').locator('.delta').textContent()).toContain(' pp from ');
  for (const code of ['KDA-WB-NY-GDP-MKTP-CD-KEN', 'KDA-WB-NY-GDP-PCAP-CD-KEN']) expect(await card(page, code).locator('.delta').textContent()).toContain('US$');
  const deltas = await page.locator('#pulse-grid .metric-card .delta').allTextContents();
  for (const d of deltas) expect(d, d).not.toMatch(/\d[.,]\d{3}(?!\d)|\d{4,}\.\d/); // no raw 3-decimal or unformatted large numbers
});

test('P45-14: the Pulse hero never shows a stale % chip on a per-person card', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/#/', { waitUntil: 'domcontentloaded' });
  const hero = page.locator('.hero .pulse-card');
  const dots = hero.locator('.pulse-dot');
  await expect(dots.first()).toBeVisible({ timeout: 20_000 });
  const n = await dots.count();
  for (let i = 0; i < n; i += 1) {
    await dots.nth(i).click();
    await page.waitForTimeout(400);
    const label = (await hero.locator('.metric-label').innerText()).trim();
    const chip = hero.locator('.unit-chip.metric-unit');
    if (/per capita|per person/i.test(label) && await chip.count()) expect(await chip.innerText(), label).not.toMatch(/%/);
    const value = (await hero.locator('.feature-value').innerText()).trim();
    if (/Central Bank Rate/i.test(label)) expect(value).toBe('8.75%');
    const trend = (await hero.locator('.trend').innerText()).trim();
    if (/inflation|rate|bill/i.test(label) && /from/.test(trend)) expect(trend, label).toMatch(/ pp from /);
  }
});
