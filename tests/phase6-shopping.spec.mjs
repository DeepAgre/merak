import { test, expect } from '@playwright/test';

const seed = () => {
  sessionStorage.setItem('merak-offer', 'seen');
  sessionStorage.setItem('merak-motion-intro-seen', '1');
  localStorage.setItem('merak-bag', JSON.stringify([{ key: '1-0', productId: 1, name: 'Noir chocolate gâteau', portion: '500 g', image: 'photo-1578985545062-69928b1d9587', price: 2400, qty: 1 }]));
};
async function openBag(page) {
  await page.getByRole('button', { name: /Open bag/ }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
}
async function fillDelivery(page) {
  await page.getByRole('button', { name: /Arrange delivery/ }).click();
  await page.getByLabel('Full name').fill('Sample Customer');
  await page.getByLabel('Email address').fill('sample@example.com');
  await page.getByLabel('Delivery address').fill('10 Sample Street');
  await page.getByLabel('Postal code').fill('400001');
  await page.getByRole('button', { name: /Review your selection/ }).click();
  await expect(page.getByText('Sample payment card')).toBeVisible();
}
test.beforeEach(async ({ page }) => { await page.addInitScript(seed); });

test('discount survives reload and summary includes delivery', async ({ page }) => {
  await page.goto('/collection', { waitUntil: 'domcontentloaded' });
  await openBag(page);
  await page.getByRole('textbox', { name: 'Offer code' }).fill('MERAK10');
  await page.getByRole('button', { name: 'Apply' }).click();
  await expect(page.getByText('−₹240')).toBeVisible();
  await page.reload({ waitUntil: 'domcontentloaded' });
  await openBag(page);
  await expect(page.getByText('−₹240')).toBeVisible();
  await expect(page.getByText('₹2,310')).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem('merak-benefit'))).toBe('MERAK10');
});

test('failure keeps bag and success clears it after processing', async ({ page }) => {
  await page.goto('/collection', { waitUntil: 'domcontentloaded' });
  await openBag(page);
  await fillDelivery(page);
  for (const label of ['Card number', 'Expiry', 'Security code']) await expect(page.getByLabel(label)).toHaveAttribute('readonly', '');
  await page.getByLabel('Show the recovery screen').check();
  await page.getByRole('button', { name: /Complete demo order/ }).click();
  await expect(page.getByText('Preparing your moment', { exact: true }).last()).toBeVisible();
  await expect(page.getByText('Your bag is still here.')).toBeVisible();
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('merak-bag')).length)).toBe(1);
  await page.getByRole('button', { name: /Review and try again/ }).click();
  await page.getByLabel('Successful order').check();
  await page.getByRole('button', { name: /Complete demo order/ }).click();
  await expect(page.getByText('A moment, made yours.')).toBeVisible();
  await expect(page.getByText('₹2,550')).toBeVisible();
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('merak-bag')).length)).toBe(0);
});

test('toast is centred after adding a product', async ({ page }) => {
  await page.goto('/collection/noir-chocolate-gateau', { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: /Add to bag/ }).click();
  const offset = await page.locator('.toast').evaluate(el => {
    const rect = el.getBoundingClientRect();
    return Math.abs(rect.left + rect.width / 2 - document.documentElement.clientWidth / 2);
  });
  expect(offset).toBeLessThan(2);
});

test('empty bag and interrupted processing stay safe', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('merak-bag', '[]'));
  await page.goto('/collection', { waitUntil: 'domcontentloaded' });
  await openBag(page);
  await expect(page.getByText('Your bag is waiting for something lovely.')).toBeVisible();
  await page.getByRole('button', { name: /Explore the collection/ }).last().click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.goto('/collection/noir-chocolate-gateau', { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: /Add to bag/ }).click();
  await openBag(page);
  await fillDelivery(page);
  await page.getByRole('button', { name: /Complete demo order/ }).click();
  await page.getByRole('button', { name: 'Close dialog' }).click();
  await page.waitForTimeout(1500);
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('merak-bag')).length)).toBe(1);
});

test('checkout drawer fits phone and desktop widths', async ({ page }, testInfo) => {
  await page.goto('/collection', { waitUntil: 'domcontentloaded' });
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await openBag(page);
    await fillDelivery(page);
    const fits = await page.getByRole('dialog').evaluate(el => {
      const rect = el.getBoundingClientRect();
      return rect.left >= -1 && rect.right <= innerWidth + 1 && el.scrollWidth <= el.clientWidth + 1;
    });
    expect(fits, `drawer at ${width}px`).toBe(true);
    await page.getByRole('dialog').screenshot({ path: testInfo.outputPath(`checkout-${width}.png`) });
    await page.getByRole('button', { name: 'Close dialog' }).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
  }
});
