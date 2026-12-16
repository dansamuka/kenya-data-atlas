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

// One page walks both typed failures and the recovery: HTTP error, then invalid JSON, then success.
test('P45-17: mart failures show a typed error, no county figures, and retry recovers', async ({ page }) => {
  const failures = [
    { kind: 'http', fulfil: { status: 503, contentType: 'application/json', body: '{"error":"unavailable"}' } },
    { kind: 'invalid', fulfil: { status: 200, contentType: 'application/json', body: '{"meta":' } }
  ];
  let step = 0;
  await page.route(MART, route => (step < failures.length ? route.fulfill(failures[step].fulfil) : route.continue()));
  await page.goto('/#/countyiq', { waitUntil: 'domcontentloaded' });

  const view = page.locator('#countyiq-view');
  const alert = page.locator('#ciq-metrics [role="alert"]');
  for (const failure of failures) {
    const kind = await expect.poll(() => view.getAttribute('data-countyiq-error'), { timeout: 30_000 }).toBe(failure.kind).then(() => null, async () => `kind=${await view.getAttribute('data-countyiq-error')} state=${await view.getAttribute('data-countyiq-state')} detail=${await view.getAttribute('data-countyiq-error-detail')}`);
    expect(kind, `step ${step} expected ${failure.kind}`).toBeNull();
    await expect(view).toHaveAttribute('data-countyiq-state', 'error');
    await expect(alert).toContainText('No county figures or rankings are shown');
    // No bundled counties: the picker never fills and no benchmark or rank is rendered.
    expect(await page.locator('#ciq-county-select option[value^="KEN-C"]').count()).toBe(0);
    expect(await view.getByText(/\bof 6\b/).count()).toBe(0);
    step += 1;
    await alert.getByRole('button', { name: 'Try again' }).click();
    // Retry drops the old error kind at once rather than leaving it until the next response.
  }
  await expect(view).toHaveAttribute('data-countyiq-state', 'production', { timeout: 30_000 });
  expect(await page.locator('#ciq-county-select option[value^="KEN-C"]').count()).toBe(47);
});
