import { expect, test } from '@playwright/test';

/** Both tooltip variants: hover, keyboard focus, Escape, and the hover bridge (WCAG 1.4.13). */

test.beforeEach(async ({ page }) => {
  await page.goto('/#tooltip');
});

test('React tooltip opens on hover and focus and closes on Escape', async ({ page }) => {
  const trigger = page.getByRole('button', { name: 'Share', exact: true });
  await trigger.hover();
  await expect(page.getByRole('tooltip', { name: 'Copies the link' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('tooltip')).toHaveCount(0);

  await page.mouse.move(0, 0);
  await trigger.focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Shift+Tab');
  await expect(page.getByRole('tooltip', { name: 'Copies the link' })).toBeVisible();
});

test('CSS tooltip opens on hover, stays open on the tooltip, closes on Escape', async ({
  page,
}) => {
  const trigger = page.getByRole('button', { name: 'CSS bottom', exact: true });
  const tooltip = page.locator('#css-tooltip-bottom');
  await expect(tooltip).toBeHidden();

  await trigger.hover();
  await expect(tooltip).toBeVisible();
  await expect(trigger).toHaveAccessibleDescription('CSS tooltip bottom');

  // Across the gap onto the tooltip
  const box = (await tooltip.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 5 });
  await expect(tooltip).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(tooltip).toBeHidden();

  // Leaving the anchor resets the dismissal
  await page.mouse.move(0, 0);
  await trigger.hover();
  await expect(tooltip).toBeVisible();
});

test('CSS tooltip opens on keyboard focus and closes on Escape', async ({ page }) => {
  const trigger = page.getByRole('button', { name: 'CSS top', exact: true });
  const tooltip = page.locator('#css-tooltip-top');
  await trigger.focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Shift+Tab');
  await expect(trigger).toBeFocused();
  await expect(tooltip).toBeVisible();
  const [t, a] = [(await tooltip.boundingBox())!, (await trigger.boundingBox())!];
  expect(t.y + t.height).toBeLessThanOrEqual(a.y);

  await page.keyboard.press('Escape');
  await expect(tooltip).toBeHidden();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Shift+Tab');
  await expect(tooltip).toBeVisible();
});
