import { test, expect } from '@playwright/test';

test('indicator rankings expose published distribution and pinned-county context', async ({ page }) => {
  const uncaught=[];
  page.on('pageerror',error=>uncaught.push(error.message));
  await page.setViewportSize({width:390,height:844});
  await page.goto('/#/rankings',{waitUntil:'domcontentloaded'});
  await expect(page.locator('body')).toHaveAttribute('data-view','rankings');

  const indicatorTab=page.locator('[data-ri-tab="indicator"]');
  await expect(indicatorTab).toBeVisible({timeout:10000});
  await indicatorTab.click();

  const distribution=page.locator('#v2-indicator-distribution');
  await expect(distribution).toBeVisible({timeout:10000});
  // Legibility: every county dot carries a visible three-letter label by default, the plot is tall enough
  // to read, and hovering a dot shows the full county name (moved from rankings-legibility.spec.mjs).
  await expect.poll(()=>distribution.locator('.ri-indicator-dot.kda-acronym-default').count(),{timeout:10000}).toBeGreaterThanOrEqual(40);
  expect((await distribution.locator('.ri-indicator-plot').boundingBox())?.height||0).toBeGreaterThanOrEqual(220);
  const allDots=distribution.locator('.ri-indicator-dot'),labels=distribution.locator('.ri-indicator-dot .ri-indicator-label');
  const dotCount=await allDots.count();
  expect(await labels.count()).toBe(dotCount);
  for(const label of await labels.allTextContents())expect(label).toMatch(/^[A-Z]{3}$/);
  expect(await labels.evaluateAll(nodes=>nodes.filter(n=>getComputedStyle(n).display!=='none').length)).toBe(dotCount);
  expect(await distribution.locator('.ri-indicator-dot > .sr-only').count()).toBe(0);

  const dots=distribution.locator('.ri-indicator-dot:not([disabled])');
  expect(await dots.count()).toBeGreaterThan(1);
  const hoverTarget=dots.nth(5),fullName=(await hoverTarget.getAttribute('aria-label')||'').split(' · ')[0].split(',')[0].trim();
  expect(fullName).toBeTruthy();
  await hoverTarget.hover();
  await expect(distribution.locator('.kda-rank-hover-card')).toContainText(fullName);

  const first=dots.first();
  const geo=await first.getAttribute('data-ri-indicator-geo');
  expect(geo).toBeTruthy();
  await first.click();

  await expect(page).toHaveURL(new RegExp(`pinned=${String(geo).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}`));
  await expect(distribution.locator('.ri-indicator-pin')).toContainText('You are here');
  await expect(distribution.locator('.ri-indicator-context')).toContainText('National percentile');
  await expect(page.locator(`#ri-indicator-body tr[data-ri-geo="${geo}"]`)).toHaveClass(/ri-indicator-pinned/);

  const geometry=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
  expect(geometry.scroll).toBeLessThanOrEqual(geometry.viewport+1);
  expect(uncaught,'uncaught runtime errors on indicator distribution').toEqual([]);
});
