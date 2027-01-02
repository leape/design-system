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

test('long text stays inside a narrow container', async ({ page }) => {
  await page.goto('/#chip');
  const rows = page.getByRole('group', { name: 'Feelings' });
  await rows.evaluate((element) => {
    element.style.width = '10rem';
    const labels = element.querySelectorAll('.ds-chip-label');
    labels[0]!.textContent = 'A much longer name for this feeling';
    labels[1]!.textContent = 'Averyveryverylongwordwithoutanyspaces';
  });
  for (const index of [0, 1]) {
    const box = (await rows.getByRole('button').nth(index).boundingBox())!;
    expect(box.width).toBeLessThanOrEqual(160);
    expect(box.height).toBeGreaterThan(28);
  }
});

test('a link looks exactly like a button chip', async ({ page }) => {
  await page.goto('/#chip');
  const look = (name: string, role: 'link' | 'button') =>
    page.getByRole(role, { name, exact: true }).evaluate((element) => {
      const s = getComputedStyle(element);
      return [
        s.height,
        s.padding,
        s.font,
        s.color,
        s.backgroundColor,
        s.border,
        s.borderRadius,
      ].concat(s.textDecorationLine);
    });
  expect(await look('Link styled as chip', 'link')).toEqual(await look('outline', 'button'));
});

test('text is regular, only a selected solid chip is heavier, all through one token', async ({
  page,
}) => {
  await page.goto('/#chip');
  const rows = page.locator('.pg-demo').filter({ hasText: 'All looks in every state' });
  const weights = () =>
    rows
      .locator('.pg-row')
      .evaluateAll((all) =>
        all.map((row) =>
          [...row.querySelectorAll('.ds-chip')].map((chip) => getComputedStyle(chip).fontWeight),
        ),
      );
  const regular = ['400', '400', '400', '400'];
  expect(await weights()).toEqual([regular, regular, ['400', '600', '400', '600']]);

  await page.addStyleTag({ content: '.ds-chip { --ds-chip-font-weight: 500 }' });
  expect((await weights()).flat()).toEqual(Array(12).fill('500'));
});
