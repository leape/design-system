import { expect, test, type Page } from '@playwright/test';

/**
 * Dialog and Sheet on a phone viewport, at every motion level (Requirements 3.6, 4.2, 4.3, 7.3):
 * keyboard opening, focus inside, scroll lock, Escape, unmount after the exit animation,
 * focus return; Sheet also closes on a tap on the backdrop.
 */
test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

const LEVELS = ['full', 'reduced', 'off'] as const;

const OVERLAYS = [
  { page: 'dialog', trigger: 'Open dialog', title: 'Delete entry?' },
  { page: 'sheet', trigger: 'Open sheet', title: 'Sort entries' },
] as const;

async function openAt(page: Page, hash: string, level: (typeof LEVELS)[number]) {
  await page.goto(`/#${hash}`);
  await page.getByTestId('motion-select').selectOption(level);
  await expect(page.getByTestId('motion-level')).toHaveText(level);
}

function focusIsInsideDialog(page: Page) {
  return page.evaluate(
    () => document.querySelector('[role="dialog"]')?.contains(document.activeElement) ?? false,
  );
}

function rootToken(page: Page, name: string) {
  return page.evaluate(
    (token) => getComputedStyle(document.documentElement).getPropertyValue(token).trim(),
    name,
  );
}

// CSS side of Property 3: without data-motion the system setting counts, data-motion="full" overrides it
test('motion tokens follow prefers-reduced-motion unless data-motion is set', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#dialog');
  await expect(page.locator('html')).not.toHaveAttribute('data-motion');
  await expect(page.getByTestId('motion-level')).toHaveText('reduced');
  expect(await rootToken(page, '--ds-motion-space')).toBe('0');
  expect(await rootToken(page, '--ds-reveal-distance')).toBe('0');

  await page.getByTestId('motion-select').selectOption('full');
  await expect(page.getByTestId('motion-level')).toHaveText('full');
  expect(await rootToken(page, '--ds-motion-space')).toBe('1');
  // The playground build minifies 0.75rem to .75rem
  expect(await rootToken(page, '--ds-reveal-distance')).toMatch(/^0?\.75rem$/);
});

for (const level of LEVELS) {
  for (const overlay of OVERLAYS) {
    test(`${overlay.page}: keyboard, focus, scroll lock and unmount (motion ${level})`, async ({
      page,
    }) => {
      await openAt(page, overlay.page, level);
      const html = page.locator('html');
      const trigger = page.getByRole('button', { name: overlay.trigger, exact: true });

      await trigger.focus();
      await page.keyboard.press('Enter');
      const dialog = page.getByRole('dialog', { name: overlay.title });
      await expect(dialog).toBeVisible();
      await expect.poll(() => focusIsInsideDialog(page)).toBe(true);
      await expect(html).toHaveClass(/\bds-scroll-locked\b/);
      await expect(page.locator('.ds-overlay')).toHaveAttribute('data-state', 'open');

      await page.keyboard.press('Escape');
      // Radix Presence removes content and backdrop once their exit animation has ended
      await expect(page.getByRole('dialog')).toHaveCount(0);
      await expect(page.locator('.ds-overlay')).toHaveCount(0);
      await expect(html).not.toHaveClass(/\bds-scroll-locked\b/);
      await expect(trigger).toBeFocused();
    });
  }

  test(`sheet closes on a backdrop tap (motion ${level})`, async ({ page }) => {
    await openAt(page, 'sheet', level);
    await page.getByRole('button', { name: 'Open sheet', exact: true }).tap();
    await expect(page.getByRole('dialog', { name: 'Sort entries' })).toBeVisible();
    // The sheet covers at most 85dvh from the bottom; the top strip is backdrop
    await page.locator('.ds-overlay').tap({ position: { x: 195, y: 24 } });
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(page.locator('.ds-overlay')).toHaveCount(0);
    await expect(page.locator('html')).not.toHaveClass(/\bds-scroll-locked\b/);
  });
}
