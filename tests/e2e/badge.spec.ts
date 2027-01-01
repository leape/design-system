import { expect, test } from '@playwright/test';

test('the number is a circle flush with the badge and grows with more digits', async ({ page }) => {
  await page.goto('/#badge');
  const heading = page.locator('.pg-badge-heading .ds-badge');
  const badge = (await heading.boundingBox())!;
  const number = (await heading.locator('.ds-badge-number').boundingBox())!;
  expect([number.width, number.height, badge.height]).toEqual([36, 36, 36]);
  expect([number.x, number.y]).toEqual([badge.x, badge.y]);

  const wide = (await page.locator('.ds-badge-number', { hasText: '128' }).boundingBox())!;
  expect(wide.height).toBe(36);
  expect(wide.width).toBeGreaterThan(36);
});

test('long text wraps inside a narrow container', async ({ page }) => {
  await page.goto('/#badge');
  const badge = page.locator('.pg-badge-heading .ds-badge');
  await badge.evaluate((element) => {
    element.parentElement!.style.width = '10rem';
    element.querySelector('.ds-badge-text')!.textContent = 'A much longer name for this step';
  });
  const box = (await badge.boundingBox())!;
  expect(box.width).toBeLessThanOrEqual(160);
  expect(box.height).toBeGreaterThan(36);
});
