import { expect, test, type Locator, type Page } from '@playwright/test';

/** Moves the mouse across the gap; `hover()` would scroll the page under it. */
async function moveOnto(page: Page, surface: Locator) {
  const box = (await surface.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 8 });
}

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

test('openOnHover: opens under the mouse, a click keeps it open', async ({ page }) => {
  const trigger = page.getByRole('button', { name: 'How we count', exact: true });
  const popover = page.getByRole('dialog', { name: 'How we count' });
  await trigger.hover();
  await expect(popover).toBeVisible();
  // Across the gap onto the surface
  await moveOnto(page, popover);
  await page.waitForTimeout(300);
  await expect(popover).toBeVisible();
  await page.mouse.move(0, 0);
  await expect(popover).toHaveCount(0);

  await trigger.hover();
  await expect(popover).toBeVisible();
  await trigger.click();
  await page.mouse.move(0, 0);
  await page.waitForTimeout(300);
  await expect(popover).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(popover).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

/** Markup without React: `popovertarget` and the `popover` attribute. */
const HOVER = 'Native, also on hover';

const nativeParts = (page: Page, name: string) => ({
  trigger: page.getByRole('button', { name, exact: true }),
  popover: page.getByRole('dialog', { name, exact: true }),
});

test('native: placed on the requested side with the same gap, closes on Escape', async ({
  page,
}) => {
  await page.evaluate(() => document.documentElement.setAttribute('data-motion', 'off'));
  for (const side of ['bottom', 'top', 'left', 'right'] as const) {
    const { trigger, popover } = nativeParts(page, `Native ${side}`);
    await trigger.evaluate((element) => {
      element.style.cssText = 'position: fixed; top: 300px; left: 560px';
    });
    await trigger.press('Enter');
    await expect(popover).toBeFocused();
    const a = (await trigger.boundingBox())!;
    const b = (await popover.boundingBox())!;
    const gap = {
      bottom: b.y - (a.y + a.height),
      top: a.y - (b.y + b.height),
      left: a.x - (b.x + b.width),
      right: b.x - (a.x + a.width),
    }[side];
    expect(Math.abs(gap - 8), side).toBeLessThanOrEqual(1);
    await page.keyboard.press('Escape');
    await expect(popover).toBeHidden();
    await expect(trigger).toBeFocused();
  }
});

test('native: flips at the viewport edge and stays inside a phone viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  for (const name of ['Native bottom', 'Native top', 'Native left', 'Native right', HOVER]) {
    const { trigger, popover } = nativeParts(page, name);
    for (const block of ['end', 'start'] as const) {
      await trigger.evaluate(
        (element, position) => element.scrollIntoView({ block: position }),
        block,
      );
      await trigger.click();
      await expect(popover).toBeVisible();
      const box = (await popover.boundingBox())!;
      expect(box.x, name).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width, name).toBeLessThanOrEqual(320);
      expect(box.y, name).toBeGreaterThanOrEqual(0);
      expect(box.y + box.height, name).toBeLessThanOrEqual(568);
      await page.keyboard.press('Escape');
      await expect(popover).toBeHidden();
    }
  }
});

test('native: keeps its width and a gap next to a button at the edge', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  for (const [name, edge] of [
    [HOVER, 'right'],
    ['Native left', 'left'],
    ['Native right', 'right'],
  ] as const) {
    const { trigger, popover } = nativeParts(page, name);
    await trigger.evaluate((element, side) => {
      element.style.cssText = `position: fixed; top: 200px; ${side}: 16px`;
    }, edge);
    await trigger.press('Enter');
    await expect(popover).toBeVisible();
    const box = (await popover.boundingBox())!;
    expect(box.width, name).toBeGreaterThan(150);
    expect(box.x, name).toBeGreaterThanOrEqual(7.5);
    expect(box.x + box.width, name).toBeLessThanOrEqual(352.5);
    await page.keyboard.press('Escape');
    await trigger.evaluate((element) => element.removeAttribute('style'));
  }
});

test('native hover: opens without taking focus, closes after leaving', async ({ page }) => {
  const { trigger, popover } = nativeParts(page, HOVER);
  await trigger.hover();
  await expect(popover).toBeVisible();
  await expect(popover).not.toBeFocused();
  await expect(popover).toHaveAttribute('autofocus');
  await moveOnto(page, popover);
  await page.waitForTimeout(300);
  await expect(popover).toBeVisible();
  await page.mouse.move(0, 0);
  await expect(popover).toBeHidden();
});

test('native hover: a click keeps it open, the next one closes it', async ({ page }) => {
  const { trigger, popover } = nativeParts(page, HOVER);
  await trigger.hover();
  await expect(popover).toBeVisible();
  await trigger.click();
  await expect(popover).toBeFocused();
  await page.mouse.move(0, 0);
  await page.waitForTimeout(300);
  await expect(popover).toBeVisible();
  await trigger.click();
  await expect(popover).toBeHidden();
  // Still under the mouse: stays closed until the pointer has left the button
  await page.waitForTimeout(200);
  await expect(popover).toBeHidden();
});

test('native hover: Escape closes it and a pinned popover is not replaced', async ({ page }) => {
  const { trigger, popover } = nativeParts(page, HOVER);
  await trigger.hover();
  await expect(popover).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(popover).toBeHidden();
  await page.waitForTimeout(200);
  await expect(popover).toBeHidden();

  const pinned = nativeParts(page, 'Native top');
  await pinned.trigger.click();
  await trigger.hover();
  await page.waitForTimeout(200);
  await expect(popover).toBeHidden();
  await expect(pinned.popover).toBeVisible();
});

test.describe('touch', () => {
  test.use({ hasTouch: true });
  test('a tap opens and closes both hover variants', async ({ page }) => {
    for (const name of ['How we count', HOVER]) {
      const { trigger, popover } = nativeParts(page, name);
      await trigger.tap();
      await expect(popover).toBeVisible();
      await page.waitForTimeout(300);
      await expect(popover).toBeVisible();
      await trigger.tap();
      await expect(popover).toBeHidden();
    }
  });
});
