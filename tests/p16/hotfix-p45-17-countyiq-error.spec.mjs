import { test, expect } from '@playwright/test';
import fs from 'node:fs';

// S03 regression test: P45-17 with its P45-05 prerequisite. When the CountyIQ mart cannot be loaded,
// the view must show a typed error with a retry, and must not fall back to bundled county rows that it
// would then rank against each other.

test.beforeEach(async ({ page }) => {
  const local = process.env.KDA_LOCAL_D3;
  if (local) await page.route('**/ajax/libs/d3/**', route => route.fulfill({ contentType: 'application/javascript', body: fs.readFileSync(local, 'utf8') }));
});

// The service worker would answer from its cache, out of reach of page.route.
test.use({ serviceWorkers: 'block' });

const MART = '**/data/countyiq/county-summary.json*';

for (const failure of [
  { kind: 'http', fulfil: { status: 503, contentType: 'application/json', body: '{"error":"unavailable"}' } },
  { kind: 'invalid', fulfil: { status: 200, contentType: 'application/json', body: '{"meta":' } }
]) {
  test(`P45-17: a ${failure.kind} mart failure shows a typed error and no county figures`, async ({ page }) => {
    let fail = true;
    await page.route(MART, route => (fail ? route.fulfill(failure.fulfil) : route.continue()));
    await page.goto('/#/countyiq', { waitUntil: 'domcontentloaded' });

    const view = page.locator('#countyiq-view');
    await expect(view).toHaveAttribute('data-countyiq-state', 'error', { timeout: 30_000 });
    await expect(view).toHaveAttribute('data-countyiq-error', failure.kind);
    const alert = page.locator('#ciq-metrics [role="alert"]');
    await expect(alert).toContainText('No county figures or rankings are shown');
    // No bundled counties: the picker never fills and no benchmark or rank is rendered.
    expect(await page.locator('#ciq-county-select option[value^="KEN-C"]').count()).toBe(0);
    expect(await page.locator('#countyiq-view').getByText(/\bof 6\b/).count()).toBe(0);

    // Retry recovers once the mart is reachable again.
    fail = false;
    await alert.getByRole('button', { name: 'Try again' }).click();
    await expect(view).toHaveAttribute('data-countyiq-state', 'production', { timeout: 30_000 });
    expect(await page.locator('#ciq-county-select option[value^="KEN-C"]').count()).toBe(47);
  });
}
