import { test, expect } from '@playwright/test';
const state = page => page.evaluate(() => window.__MERAK_MOTION__());
async function ready(page) {
  await expect(page.locator('.loader')).toHaveCount(0);
  await expect(page.locator('.page-cover')).toHaveCount(0);
  await page.waitForTimeout(950);
}
async function route(page, path) {
  await page.locator(`footer a[href="${path}"]`).first().evaluate(el => el.click());
  await expect(page).toHaveURL(new RegExp(path === '/' ? '/$' : `${path}$`));
  await ready(page);
}
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem('merak-offer', 'seen');
    window.coverDurations = [];
    let start;
    new MutationObserver(() => {
      const visible = !!document.querySelector('.page-cover');
      if (visible && start === undefined) start = performance.now();
      if (!visible && start !== undefined) { window.coverDurations.push(performance.now() - start); start = undefined; }
    }).observe(document, { childList: true, subtree: true });
  });
});
test('repeated routes clean up triggers and keep one smooth-scroll runtime', async ({ page }) => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('/', { waitUntil: 'domcontentloaded' }); await ready(page);
  const baselines = {};
  for (let cycle = 0; cycle < 3; cycle++) {
    for (const path of ['/collection', '/philosophy', '/gifting', '/work-with-me', '/']) {
      await route(page, path);
      const s = await state(page);
      expect(s.lenisInstances).toBe(1); expect(s.tickerCallbacks).toBe(1);
      expect(s.locks).toBe(0); expect(s.triggers.every(t => t.connected)).toBe(true);
      expect(s.triggers.filter(t => t.id === 'merak:parallax').length).toBe(path === '/' ? 1 : 0);
      if (path === '/collection') expect(s.triggers.length).toBeGreaterThan(0);
      const signature = s.triggers.map(t => t.id).sort();
      if (cycle === 0) baselines[path] = signature;
      else expect(signature).toEqual(baselines[path]);
      expect(await page.evaluate(() => window.scrollY)).toBe(0);
      expect(await page.evaluate(() => coverDurations.at(-1))).toBeLessThan(1200);
    }
  }
  await page.evaluate(() => { history.back(); setTimeout(() => history.back(), 80); });
  await expect(page).toHaveURL(/\/gifting$/); await ready(page);
  expect((await state(page)).triggers.every(t => t.connected)).toBe(true);
  expect(errors).toEqual([]);
});
test('drawer locks through exit, restores scroll and supports keyboard close', async ({ page }) => {
  await page.goto('/collection', { waitUntil: 'domcontentloaded' }); await ready(page);
  await page.getByRole('button', { name: /Open bag/ }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Shift+Tab');
  expect(await page.getByRole('dialog').evaluate(el => el.contains(document.activeElement))).toBe(true);
  expect((await state(page)).stopped).toBe(true);
  const before = await page.evaluate(() => scrollY);
  await page.mouse.move(20, 400); await page.mouse.wheel(0, 800); await page.waitForTimeout(250);
  expect(await page.evaluate(() => scrollY)).toBe(before);
  await page.keyboard.press('Escape');
  expect((await state(page)).locks).toBeGreaterThan(0);
  await expect(page.getByRole('dialog')).toHaveCount(0);
  expect((await state(page)).locks).toBe(0);
  expect((await state(page)).stopped).toBe(false);
  await expect(page.getByRole('button', { name: /Open bag/ })).toBeFocused();
});
test('reduced motion and preference changes leave content visible', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/', { waitUntil: 'domcontentloaded' }); await ready(page);
  await expect.poll(async () => (await state(page)).lenisInstances).toBe(0);
  expect((await state(page)).triggers).toEqual([]);
  await expect(page.locator('h1')).toBeVisible();
  await route(page, '/collection');
  await expect(page.locator('.product-image img').first()).toHaveCSS('opacity', '1');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect.poll(async () => (await state(page)).lenisInstances).toBe(1);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect.poll(async () => (await state(page)).triggers.length).toBe(0);
  await expect.poll(async () => (await state(page)).lenisInstances).toBe(0);
});
test('loader is bounded and only appears once per session', async ({ page }) => {
  await page.addInitScript(() => {
    window.loaderTimes = {};
    const obs = new MutationObserver(() => {
      const visible = !!document.querySelector('.loader');
      if (visible && !window.loaderTimes.start) window.loaderTimes.start = performance.now();
      if (!visible && window.loaderTimes.start && !window.loaderTimes.end) window.loaderTimes.end = performance.now();
    });
    obs.observe(document, { childList: true, subtree: true });
  });
  await page.route('**/fonts/**', async route => { await new Promise(r => setTimeout(r, 2000)); await route.continue().catch(() => {}); });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect.poll(() => page.evaluate(() => !!loaderTimes.end)).toBe(true);
  const duration = await page.evaluate(() => loaderTimes.end - loaderTimes.start);
  expect(duration).toBeLessThan(1500);
  await page.reload({ waitUntil: 'domcontentloaded' });
  expect(await page.evaluate(() => loaderTimes.start)).toBeUndefined();
});
test('responsive routes have no horizontal overflow and one heading', async ({ page }, testInfo) => {
  for (const width of [360, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/', { waitUntil: 'domcontentloaded' }); await ready(page);
    if (width === 360 || width === 1440) await page.screenshot({ path: testInfo.outputPath(`home-${width}.png`) });
    for (const path of ['/', '/collection', '/gifting']) {
      if (path !== '/') await route(page, path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width} ${path}`).toBe(true);
      await expect(page.locator('h1')).toHaveCount(1);
    }
  }
});
