import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const routes = [
  '/', '/collection', '/collection/noir-chocolate-gateau',
  '/philosophy', '/gifting', '/work-with-me', '/not-a-page',
];

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem('merak-offer', 'seen'));
});

test('all pages fit six screen widths, keep one heading, and avoid script errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  const results = [];
  for (const width of [360, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of routes) {
      await page.goto(path, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('.loader')).toHaveCount(0);
      results.push(await page.evaluate(() => ({
        width: innerWidth,
        overflow: Math.max(0, document.documentElement.scrollWidth - innerWidth),
        headings: document.querySelectorAll('main h1').length,
      })));
    }
  }
  expect(results.filter(result => result.overflow > 0 || result.headings !== 1)).toEqual([]);
  expect(errors).toEqual([]);
});

test('hero video pauses after leaving the viewport', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await expect(page.locator('.loader')).toHaveCount(0);
  await page.locator('#reviews').evaluate(element => element.scrollIntoView({ behavior: 'instant', block: 'start' }));
  await expect.poll(() => page.locator('.hero-video').evaluate(video => video.paused)).toBe(true);
});

test('content images have dimensions and responsive sources', async ({ page }) => {
  for (const path of ['/', '/collection', '/collection/noir-chocolate-gateau', '/gifting']) {
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.loader')).toHaveCount(0);
    const images = await page.locator('main img').evaluateAll(elements => elements.map(image => ({
      width: Number(image.getAttribute('width')),
      height: Number(image.getAttribute('height')),
      responsive: image.matches('.product-image img, .product-detail > img, .gift-photo img') ? Boolean(image.srcset) : true,
      lazy: image.matches('.product-image img') ? image.loading === 'lazy' || image.fetchPriority === 'high' : true,
    })));
    expect(images.length).toBeGreaterThan(0);
    expect(images.filter(image => !image.width || !image.height || !image.responsive || !image.lazy)).toEqual([]);
  }
});

test('keyboard focus is visible and motion preferences are respected', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.loader')).toHaveCount(0);
  await page.keyboard.press('Tab');
  const focus = await page.evaluate(() => ({
    tag: document.activeElement.tagName,
    outline: getComputedStyle(document.activeElement).outlineWidth,
  }));
  expect(['A', 'BUTTON']).toContain(focus.tag);
  expect(parseFloat(focus.outline)).toBeGreaterThanOrEqual(2);
  expect(await page.evaluate(() => window.__MERAK_MOTION__().lenisInstances)).toBe(0);
  expect(await page.evaluate(() => window.__MERAK_MOTION__().triggers.length)).toBe(0);
  expect(await page.locator('.hero-video').evaluate(video => video.paused)).toBe(true);
  expect(await page.locator('.reviews-marquee').first().evaluate(el => getComputedStyle(el).animationName)).toBe('none');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect.poll(() => page.evaluate(() => window.__MERAK_MOTION__().lenisInstances)).toBe(1);
  await expect.poll(() => page.locator('.reviews-marquee').first().evaluate(el => getComputedStyle(el).animationName)).not.toBe('none');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect.poll(() => page.evaluate(() => window.__MERAK_MOTION__().lenisInstances)).toBe(0);
});

test('WCAG AA checks pass on every page', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of routes) {
      await page.goto(path, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('.loader')).toHaveCount(0);
      const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      expect(result.violations.map(issue => ({ page: path, width, id: issue.id, nodes: issue.nodes.map(node => node.target) }))).toEqual([]);
    }
  }
});
