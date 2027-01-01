import { expect, test } from '@playwright/test';

test('a selected chip stays recognisable in forced colours', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' });
  await page.goto('/#chip');
  const row = page.locator('.pg-row', { has: page.getByRole('button', { name: 'outline' }) });
  const background = (name: string) =>
    row
      .getByRole('button', { name, exact: true })
      .evaluate((element) => getComputedStyle(element).backgroundColor);
  expect(await background('Selected')).not.toBe(await background('outline'));
});

test('a chip for an action triggers it on every press', async ({ page }) => {
  await page.goto('/#chip');
  const chip = page.getByRole('button', { name: 'Add entry' });
  await chip.click();
  await chip.press('Enter');
  await expect(page.getByText('2 added')).toBeVisible();
  await expect(chip).not.toHaveAttribute('aria-pressed');
});
