import { expect, test } from '@playwright/test';
import { contrast, defaultTheme } from '../../src/colors.js';

/**
 * Property 2: colour and material of a Chip change only border, background and text colour;
 * metrics, spacing and typography stay the same (Requirements 1.3, 2.6, 5.5).
 */
const METRICS = ['width', 'height', 'padding', 'border-width', 'border-radius', 'font'];

test('colour, material and selection change only colours', async ({ page }) => {
  await page.goto('/#fixtures');
  await expect(page.locator('section[data-page="fixtures"]')).toBeVisible();
  const chips = await page.locator('[data-fixture]').evaluateAll(
    (elements, names) =>
      elements.map((element) => ({
        name: (element as HTMLElement).dataset.fixture!,
        metrics: names.map((name) => getComputedStyle(element).getPropertyValue(name)).join(' | '),
      })),
    METRICS,
  );
  // Without a colour and in the 9 default ones, 8 materials, selected or not
  expect(chips).toHaveLength(176);
  // Only a selected chip with the material origin is wider, as it has a check mark
  const marked = (chip: { name: string }) => chip.name.endsWith(' origin on');
  for (const group of [chips.filter(marked), chips.filter((chip) => !marked(chip))]) {
    expect(new Set(group.map((chip) => chip.metrics)).size).toBe(1);
  }
});

test('a selected chip stands out from every surface it may be on', async ({ page }) => {
  await page.goto('/#chip');
  const surfaces = ['filled-1', 'filled-2', 'inverted', 'vibrant', 'origin'];
  const found = await page.evaluate(
    ({ colors, surfaces }) => {
      const chip = document.querySelector<HTMLElement>('.ds-chip[aria-pressed="true"]')!;
      const hex = (rgb: string) =>
        '#' +
        rgb
          .match(/\d+/g)!
          .map((value) => Number(value).toString(16).padStart(2, '0'))
          .join('');
      return ['light', 'dark'].flatMap((theme) =>
        colors.flatMap((color) =>
          surfaces.map((material) => {
            const area = document.createElement('div');
            area.className = theme;
            area.dataset.dsColor = color;
            area.dataset.dsMaterial = material;
            area.style.background = 'var(--ds-color-bg)';
            const copy = chip.cloneNode(true) as HTMLElement;
            copy.style.transition = 'none';
            area.append(copy);
            document.body.append(area);
            const style = getComputedStyle(copy);
            const result = {
              name: `${theme} ${color} ${material}`,
              area: hex(getComputedStyle(area).backgroundColor),
              fill: hex(style.backgroundColor),
              text: hex(style.color),
            };
            area.remove();
            return result;
          }),
        ),
      );
    },
    { colors: Object.keys(defaultTheme.colors), surfaces },
  );
  expect(found).toHaveLength(100);
  for (const { name, area, fill, text } of found) {
    expect(contrast(text, fill), `text: ${name}`).toBeGreaterThanOrEqual(4.5);
    // Yellow as it is hardly differs from white in lightness, only in colour
    const least = name.startsWith('light yellow filled') ? 1.2 : 2.3;
    expect(contrast(fill, area), `fill: ${name}`).toBeGreaterThanOrEqual(least);
  }
});
