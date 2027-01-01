import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/#popover');
});

test('opens on click, closes on outside click and on Escape', async ({ page }) => {
  const trigger = page.getByRole('button', { name: 'About this figure', exact: true });
  const popover = page.getByRole('dialog', { name: 'About this figure' });
  await trigger.click();
  await expect(popover).toBeVisible();
  await page.locator('h1').first().click();
  await expect(popover).toHaveCount(0);

  await trigger.click();
  await expect(popover).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(popover).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('does not lock scrolling and stays inside a phone viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  for (const side of ['bottom', 'top', 'left', 'right']) {
    await page.getByRole('button', { name: `Popover ${side}`, exact: true }).click();
    const popover = page.getByRole('dialog', { name: `Placed ${side}` });
    await expect(popover).toBeVisible();
    await expect(page.locator('html')).not.toHaveClass(/ds-scroll-locked/);
    const box = (await popover.boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(320);
    await page.keyboard.press('Escape');
    await expect(popover).toHaveCount(0);
  }
});

/** Needs one shared copy of @radix-ui/react-dismissable-layer for Dialog and Popover. */
test('inside a dialog: on top, usable, and closes on its own', async ({ page }) => {
  await page.getByRole('button', { name: 'Dialog with popover', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Share list' });
  const trigger = page.getByRole('button', { name: 'Who can see this?', exact: true });
  const popover = page.getByRole('dialog', { name: 'Visibility' });

  await trigger.click();
  // Fails if the dialog covers the popover or blocks its pointer events
  await page.getByRole('button', { name: 'Copy link', exact: true }).click();
  await expect(popover).toBeVisible();
  await expect(dialog).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(popover).toHaveCount(0);
  await expect(dialog).toBeVisible();
  await expect(trigger).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
});
