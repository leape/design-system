import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { pages } from '../../playground/registry.js';

/**
 * Requirement 6.5: axe finds no violation on any component page, in light and dark.
 * Overlays are also checked in their open state.
 */
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const THEMES = ['light', 'dark'] as const;

/** Listed (non-hidden) registry pages; a new registry line adds its page here. */
const PAGE_IDS = pages.filter((entry) => !entry.hidden).map((entry) => entry.id);

async function open(page: Page, hash: string, theme: (typeof THEMES)[number]) {
  await page.goto(`/#${hash}`);
  await page.getByTestId('theme-select').selectOption(theme);
  await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
}

/** Waits until finite animations and colour transitions are done, so colours are final. */
async function settle(page: Page) {
  await page.evaluate(async () => {
    // Two frames, so transitions started by the last change are registered
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    await Promise.all(
      document
        .getAnimations()
        // Loaders never finish
        .filter((animation) => animation.effect?.getTiming().iterations !== Infinity)
        .map((animation) => animation.finished),
    );
  });
}

async function analyze(page: Page, selector: string) {
  await settle(page);
  const result = await new AxeBuilder({ page }).include(selector).withTags(TAGS).analyze();
  return result.violations.map((v) => ({
    id: v.id,
    nodes: v.nodes.map((node) => node.target.join(' ')),
  }));
}

test('the page list matches the playground navigation', async ({ page }) => {
  await page.goto('/#all');
  const ids = await page
    .locator('main section[data-page]')
    .evaluateAll((sections) => sections.map((s) => s.getAttribute('data-page')));
  expect(ids).toEqual(PAGE_IDS);
});

for (const theme of THEMES) {
  for (const id of PAGE_IDS) {
    test(`${id} has no axe violations (${theme})`, async ({ page }) => {
      await open(page, id, theme);
      await expect(page.locator(`section[data-page="${id}"]`)).toBeVisible();
      expect(await analyze(page, `[data-page="${id}"]`)).toEqual([]);
    });
  }

  test(`overview has no axe violations (${theme})`, async ({ page }) => {
    await open(page, '', theme);
    await expect(page.locator('[data-start]')).toBeVisible();
    expect(await analyze(page, '.pg-app')).toEqual([]);
  });

  test(`open demo code has no axe violations (${theme})`, async ({ page }) => {
    await open(page, 'popover', theme);
    await page.getByRole('button', { name: 'Show code: top' }).first().click();
    expect(await analyze(page, '[data-page="popover"]')).toEqual([]);
  });

  test(`open Dialog has no axe violations (${theme})`, async ({ page }) => {
    await open(page, 'dialog', theme);
    await page.getByRole('button', { name: 'Open dialog', exact: true }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    expect(await analyze(page, '[role="dialog"]')).toEqual([]);
  });

  test(`open Sheet has no axe violations (${theme})`, async ({ page }) => {
    await open(page, 'sheet', theme);
    await page.getByRole('button', { name: 'Open sheet', exact: true }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    expect(await analyze(page, '[role="dialog"]')).toEqual([]);
  });

  test(`open Popover has no axe violations (${theme})`, async ({ page }) => {
    await open(page, 'popover', theme);
    await page.getByRole('button', { name: 'View options', exact: true }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    expect(await analyze(page, '[role="dialog"]')).toEqual([]);
  });

  test(`open Toasts have no axe violations (${theme})`, async ({ page }) => {
    await open(page, 'toast', theme);
    await page.getByRole('button', { name: 'Show toast', exact: true }).click();
    await page.getByRole('button', { name: 'Show destructive toast', exact: true }).click();
    await expect(page.locator('.ds-toast')).toHaveCount(2);
    expect(await analyze(page, '[data-page="toast"]')).toEqual([]);
  });
}
