import { test, expect } from '@playwright/test';

test('desktop cake assembles through five beats and releases on route change', async ({ page }, testInfo) => {
  await page.addInitScript(() => { sessionStorage.setItem('merak-offer', 'seen'); sessionStorage.setItem('merak-motion-intro-seen', '1'); });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.locator('#made-in-layers').scrollIntoViewIfNeeded();
  const metrics = await page.evaluate(() => {
    const t = window.__MERAK_MOTION__().triggers.find(item => item.id === 'merak:layers');
    return { trigger: t, count: document.querySelectorAll('.layer-art').length };
  });
  expect(metrics.trigger?.connected).toBe(true);
  expect(metrics.count).toBe(5);
  const position = await page.locator('#made-in-layers').evaluate(el => el.getBoundingClientRect().top + scrollY);
  await page.evaluate(y => scrollTo(0, y + innerHeight * 2.4), position);
  await page.waitForTimeout(900);
  await expect(page.locator('.layer-art').last()).toHaveCSS('visibility', 'visible');
  await page.screenshot({ path: testInfo.outputPath('layers-desktop.png') });
  await page.locator('footer a[href="/collection"]').first().evaluate(el => el.click());
  await expect(page).toHaveURL(/\/collection$/);
  await expect(page.locator('.page-cover')).toHaveCount(0);
  expect((await page.evaluate(() => window.__MERAK_MOTION__().triggers)).some(t => t.id === 'merak:layers')).toBe(false);
});

test('mobile and reduced motion show a complete static story', async ({ page }, testInfo) => {
  await page.addInitScript(() => { sessionStorage.setItem('merak-offer', 'seen'); sessionStorage.setItem('merak-motion-intro-seen', '1'); });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.locator('#made-in-layers').scrollIntoViewIfNeeded();
  await expect(page.locator('.layers-static-visual img')).toBeVisible();
  await expect(page.locator('.layer-line')).toHaveCount(5);
  for (const line of await page.locator('.layer-line').all()) await expect(line).toBeVisible();
  expect((await page.evaluate(() => window.__MERAK_MOTION__().triggers)).some(t => t.id === 'merak:layers')).toBe(false);
  await page.screenshot({ path: testInfo.outputPath('layers-mobile.png'), fullPage: true });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.layers-static-visual img')).toBeVisible();
  expect((await page.evaluate(() => window.__MERAK_MOTION__().triggers)).some(t => t.id === 'merak:layers')).toBe(false);
});
