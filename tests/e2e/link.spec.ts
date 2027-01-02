import { expect, test } from '@playwright/test';
import { colorScale, defaultTheme } from '../../src/colors.js';

test('external links name the new tab, React and CSS only', async ({ page }) => {
  await page.goto('/#link');
  const links = page.locator('section[data-page="link"] a[target="_blank"]');
  await expect(links).toHaveCount(2);
  await expect(links.nth(0)).toHaveAccessibleName('external link (opens in a new tab)');
  await expect(links.nth(1)).toHaveAccessibleName('external (opens in a new tab)');
});

test('the arrow never wraps to a line of its own', async ({ page }) => {
  await page.goto('/#link');
  const link = page.getByRole('link', { name: 'internal targets' });
  const orphaned = await link.evaluate((element) => {
    const paragraph = element.closest('p')!;
    const svg = element.querySelector('svg')!;
    const word = document.createRange();
    const text = element.firstChild!;
    word.setStart(text, text.textContent!.lastIndexOf('targets'));
    word.setEnd(text, text.textContent!.length);
    const widths: number[] = [];
    for (let width = 60; width <= 400; width += 2) {
      paragraph.style.width = `${width}px`;
      if (svg.getBoundingClientRect().top > word.getBoundingClientRect().bottom) widths.push(width);
    }
    return widths;
  });
  expect(orphaned).toEqual([]);
});

test('hover makes the underline thicker and keeps the text colour', async ({ page }) => {
  await page.goto('/#link');
  const link = page.locator('[data-config-stage] a');
  const textColor = await link.evaluate((element) => getComputedStyle(element).color);
  await expect(link).toHaveCSS('text-decoration-thickness', '1px');
  await link.hover();
  await expect(link).toHaveCSS('text-decoration-thickness', '2px');
  await expect(link).toHaveCSS('text-decoration-color', textColor);
  await expect(link).toHaveCSS('color', textColor);
});

test('a link in a colour uses it for the text and stays readable on every surface', async ({
  page,
}) => {
  await page.goto('/#colors');
  const areas = page.locator('.pg-demo').filter({ hasText: 'Components in an area' });
  const colorIn = async (area: string) => {
    const [color, material] = area.split(', ') as [string, string];
    await areas.getByLabel('color', { exact: true }).selectOption(color);
    await areas.getByLabel('material', { exact: true }).selectOption(material);
    return areas
      .getByRole('link', { name: 'one in accent' })
      .evaluate((element) => getComputedStyle(element).color);
  };
  const { steps } = colorScale(defaultTheme.colors.violet!);
  const rgb = (hex: string) =>
    `rgb(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ')})`;
  expect(await colorIn('neutral, filled-1')).toBe(rgb(steps[6]!));
  expect(await colorIn('violet, inverted')).toBe(rgb(steps[8]!));
  // On a colour itself only black or white can be read for sure
  expect(await colorIn('blue, origin')).toBe('rgb(255, 255, 255)');
});
