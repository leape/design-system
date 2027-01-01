import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/#checkbox');
});

test('"select all" shows a dash for some, a check for all', async ({ page }) => {
  const group = page.getByRole('group', { name: 'Days', exact: true });
  const all = group.getByRole('checkbox', { name: 'All days' });
  const icons = async () => [
    await all.locator('.ds-checkbox-check').isVisible(),
    await all.locator('.ds-checkbox-minus').isVisible(),
  ];
  await expect(all).toHaveAttribute('aria-checked', 'mixed');
  expect(await icons()).toEqual([false, true]);
  await all.click();
  await expect(group.getByRole('checkbox', { checked: true })).toHaveCount(4);
  expect(await icons()).toEqual([true, false]);
  await all.click();
  await expect(group.getByRole('checkbox', { checked: false })).toHaveCount(4);
  await expect(all.locator('.ds-checkbox-indicator')).toHaveCount(0);
});

test('the box sits at the first line of a long label', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  const box = (await page.getByRole('checkbox', { name: /^I have read/ }).boundingBox())!;
  const label = page.locator('.ds-checkbox-label', { hasText: 'I have read' });
  const line = await label.evaluate((element) => {
    const range = document.createRange();
    range.selectNodeContents(element);
    const first = range.getClientRects()[0]!;
    return { middle: first.top + first.height / 2, lines: range.getClientRects().length };
  });
  expect(line.lines).toBeGreaterThan(1);
  expect(Math.abs(line.middle - (box.y + box.height / 2))).toBeLessThanOrEqual(1);
});
