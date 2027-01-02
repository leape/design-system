import { expect, test } from '@playwright/test';

test('a selected chip stays recognisable in forced colours', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' });
  await page.goto('/#chip');
  const row = page.locator('.pg-row', { has: page.getByRole('button', { name: 'outlined' }) });
  const background = (name: string) =>
    row
      .getByRole('button', { name, exact: true })
      .evaluate((element) => getComputedStyle(element).backgroundColor);
  expect(await background('Selected')).not.toBe(await background('outlined'));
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
  expect(await look('Link styled as chip', 'link')).toEqual(await look('outlined', 'button'));
});

test('the weight is regular in every state and set through one token', async ({ page }) => {
  await page.goto('/#chip');
  const weights = () =>
    page
      .locator('.pg-demo')
      .filter({ hasText: 'Materials in every state' })
      .locator('.ds-chip')
      .evaluateAll((all) => all.map((chip) => getComputedStyle(chip).fontWeight));
  expect(await weights()).toEqual(Array(16).fill('400'));
  await page.addStyleTag({ content: '.ds-chip { --ds-chip-font-weight: 500 }' });
  expect(await weights()).toEqual(Array(16).fill('500'));
});

test('the text of a tinted chip gets darker with its background', async ({ page }) => {
  await page.goto('/#chip');
  const chip = page
    .locator('.pg-row', { has: page.getByRole('button', { name: 'turquoise' }) })
    .getByRole('button', { name: 'semi-transparent' });
  const colors = () =>
    chip.evaluate((element) => {
      const style = getComputedStyle(element);
      return [style.color, style.backgroundColor];
    });
  const before = await colors();
  await chip.hover();
  await expect.poll(async () => (await colors())[0]).not.toBe(before[0]);
  await expect.poll(async () => (await colors())[1]).not.toBe(before[1]);
});
