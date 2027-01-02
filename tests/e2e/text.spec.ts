import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

/** The roles as documented: role, phone, desktop, weight, line height, letter spacing. */
const rows = [
  ...readFileSync('docs/components/text.md', 'utf8').matchAll(
    /^\| `([\w-]+)`\s*\| ([\d.]+) px\s*\| ([\d.]+) px\s*\| (\d+)\s*\| ([\d.]+)\s*\| (-?[\d.]+)/gm,
  ),
].map(([, role, ...values]) => ({ role: role!, values: values.map(Number) }));

for (const [column, width] of [
  [0, 320],
  [1, 1280],
] as const) {
  test(`every role looks as documented at ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/#text');
    await expect(page.locator('.pg-text-role')).toHaveCount(rows.length);
    for (const { role, values } of rows) {
      const actual = await page.locator(`.pg-text-role .ds-text-${role}`).evaluate((element) => {
        const style = getComputedStyle(element);
        const size = parseFloat(style.fontSize);
        return [
          size,
          Number(style.fontWeight),
          parseFloat(style.lineHeight) / size,
          (parseFloat(style.letterSpacing) || 0) / size,
        ];
      });
      const expected = [values[column]!, values[2]!, values[3]!, values[4]!];
      actual.forEach((value, index) => expect(value, role).toBeCloseTo(expected[index]!, 2));
    }
  });
}

test('the headline font reaches headings and component titles, not the text', async ({ page }) => {
  await page.goto('/#all');
  await page.addStyleTag({ content: ':root { --ds-font-display: Georgia }' });
  const font = (selector: string) =>
    page
      .locator(selector)
      .first()
      .evaluate((element) => getComputedStyle(element).fontFamily);
  for (const selector of ['.ds-text-display-lg', '.ds-text-heading-xs', '.ds-card-title']) {
    expect(await font(selector), selector).toBe('Georgia');
  }
  for (const selector of ['.ds-text-body-md', '.ds-text-label-md', '.ds-card-description']) {
    expect(await font(selector), selector).not.toBe('Georgia');
  }
});
