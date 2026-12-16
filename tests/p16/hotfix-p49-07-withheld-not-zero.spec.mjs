import { test, expect } from '@playwright/test';
import fs from 'node:fs';

// S03 regression test: P49-07. A county whose value, rank or snapshot score is withheld (null) must be
// left out of the ranking charts, not drawn as 0 / rank 0 (Number(null) === 0 in the old finite()).

test.beforeEach(async ({ page }) => {
  const local = process.env.KDA_LOCAL_D3;
  if (local) await page.route('**/ajax/libs/d3/**', route => route.fulfill({ contentType: 'application/javascript', body: fs.readFileSync(local, 'utf8') }));
});
test.use({ serviceWorkers: 'block' });

const WITHHELD = 'Narok';

test('P49-07: a withheld county is not plotted on the snapshot or indicator charts', async ({ page }) => {
  await page.route('**/data/results/county-results.json*', async route => {
    const data = await (await route.fetch()).json();
    for (const row of data.development_snapshot) if (row.county === WITHHELD) Object.assign(row, { score: null, diagnostic_rank: null, plausible_min_rank: null, plausible_max_rank: null });
    for (const group of data.indicator_rankings) for (const row of group.rows) if (row.county === WITHHELD) {
      row.latest = { ...row.latest, value: null };
      row.ranking = { ...row.ranking, rank: null, percentile: null };
    }
    await route.fulfill({ contentType: 'application/json', body: JSON.stringify(data) });
  });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/#/rankings', { waitUntil: 'domcontentloaded' });

  const spectrum = page.locator('.ri-development-spectrum');
  await expect(spectrum.locator(`[aria-label*=", score "]`).first()).toBeAttached({ timeout: 30_000 });
  expect(await spectrum.locator(`[aria-label^="${WITHHELD},"]`).count()).toBe(0);

  await page.locator('[data-ri-tab="indicator"]').click();
  const dots = page.locator('#v2-indicator-distribution .ri-indicator-dot');
  await expect(dots.first()).toBeAttached({ timeout: 30_000 });
  expect(await dots.evaluateAll((nodes, name) => nodes.filter(n => (n.getAttribute('aria-label') || '').startsWith(name)).length, WITHHELD)).toBe(0);
});
