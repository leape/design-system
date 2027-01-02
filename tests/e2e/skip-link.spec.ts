import { expect, test } from '@playwright/test';

test('is out of sight, appears with the first Tab and moves focus to the content', async ({
  page,
}) => {
  await page.goto('/#button');
  const link = page.locator('.pg-app > .ds-skip-link');
  const bottom = async () => {
    const box = (await link.boundingBox())!;
    return box.y + box.height;
  };
  expect(await bottom()).toBeLessThanOrEqual(0);

  await page.keyboard.press('Tab');
  await expect(link).toBeFocused();
  await expect(link).toHaveCSS('text-decoration-line', 'none');
  expect((await link.boundingBox())!).toMatchObject({ x: 8, y: 8, height: 44 });

  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  expect(await bottom()).toBeLessThanOrEqual(0);
  // The next Tab stop is inside the content, and the page is still the same
  await page.keyboard.press('Tab');
  await expect(page.locator('main :focus')).toHaveCount(1);
  await expect(page.locator('section[data-page="button"]')).toBeVisible();
});
