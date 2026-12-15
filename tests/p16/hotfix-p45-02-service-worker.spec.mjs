import { test, expect } from '@playwright/test';
import fs from 'node:fs';

// S03 regression test: P45-02 (never delete other sites' caches on the shared origin).
// P45-01 (no HTML fallback for failed data requests) is unit-tested in tests/p45/service-worker.spec.mjs.

test.beforeEach(async ({ page }) => {
  const local = process.env.KDA_LOCAL_D3;
  if (local) await page.route('**/ajax/libs/d3/**', route => route.fulfill({ contentType: 'application/javascript', body: fs.readFileSync(local, 'utf8') }));
});

async function waitForController(page) {
  // The app registers sw.js lazily from site-v2.js; register it directly so the test exercises sw.js itself.
  await page.evaluate(async () => { await navigator.serviceWorker.register('sw.js'); await navigator.serviceWorker.ready; });
  if (!(await page.evaluate(() => Boolean(navigator.serviceWorker.controller)))) await page.reload({ waitUntil: 'domcontentloaded' });
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller)), { timeout: 15_000 }).toBe(true);
}

test('P45-02: activating the service worker keeps sibling caches on the origin', async ({ page }) => {
  await page.goto('/__kda-sibling-cache-fixture', { waitUntil: 'domcontentloaded' });
  await page.evaluate(async () => { const c = await caches.open('sibling-project-site-v1'); await c.put('/sibling/probe', new Response('kept')); });
  await page.goto('/#/', { waitUntil: 'domcontentloaded' });
  await waitForController(page);
  const keys = await page.evaluate(() => caches.keys());
  expect(keys).toContain('sibling-project-site-v1');
  expect(keys.some(k => k.startsWith('kenya-data-atlas-'))).toBe(true);
});
