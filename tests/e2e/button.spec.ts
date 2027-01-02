import { expect, test } from '@playwright/test';
import { colorScale, contrast, defaultTheme, productCss } from '../../src/colors.js';

/** Every variant can be read in every area, and roles keep their colour everywhere. */
test('variants in areas of every colour and surface', async ({ page }) => {
  await page.goto('/#button');
  const found = await page.evaluate(
    ({ colors, surfaces }) => {
      const buttons = ['default', 'filled', 'primary', 'destructive', 'ghost', 'link'].map(
        (variant) => document.querySelector<HTMLElement>(`.pg-demo .ds-button--${variant}`)!,
      );
      const hex = (value: string) =>
        '#' +
        value
          .match(/\d+/g)!
          .slice(0, 3)
          .map((channel) => Number(channel).toString(16).padStart(2, '0'))
          .join('');
      const seeThrough = (value: string) => value === 'rgba(0, 0, 0, 0)';
      return ['light', 'dark'].flatMap((theme) =>
        colors.flatMap((color) =>
          surfaces.flatMap((material) => {
            const area = document.createElement('div');
            area.className = theme;
            area.dataset.dsColor = color;
            area.dataset.dsMaterial = material;
            area.style.background = 'var(--ds-color-bg)';
            document.body.append(area);
            const ground = getComputedStyle(area).backgroundColor;
            const results = buttons.map((button) => {
              const copy = button.cloneNode(true) as HTMLElement;
              copy.style.transition = 'none';
              area.append(copy);
              const style = getComputedStyle(copy);
              const fill = style.backgroundColor;
              return {
                name: `${theme} ${color} ${material} ${button.className}`,
                ground: hex(ground),
                fill: hex(seeThrough(fill) ? ground : fill),
                text: hex(style.color),
              };
            });
            area.remove();
            return results;
          }),
        ),
      );
    },
    {
      colors: Object.keys(defaultTheme.colors),
      surfaces: ['filled-1', 'filled-2', 'inverted', 'vibrant', 'origin'],
    },
  );
  expect(found).toHaveLength(600);
  const role = (name: 'primary' | 'critical', theme: string) =>
    colorScale(defaultTheme.colors[defaultTheme.roles[name]]!).origin[theme as 'light' | 'dark']
      .base;
  for (const { name, ground, fill, text } of found) {
    expect(contrast(text, fill), name).toBeGreaterThanOrEqual(4.5);
    // `filled` is always a step away from what is behind it
    if (name.includes('--filled')) expect(fill, name).not.toBe(ground);
    if (!/--(primary|destructive)/.test(name)) continue;
    expect(fill, name).toBe(
      role(name.includes('--primary') ? 'primary' : 'critical', name.split(' ')[0]!),
    );
  }
});

test('buttons in a destructive toast can be read', async ({ page }) => {
  await page.goto('/#toast');
  await page.getByRole('button', { name: 'Show destructive toast', exact: true }).click();
  const toast = page.locator('.ds-toast--destructive');
  await expect(toast).toHaveCSS('background-color', 'rgb(217, 38, 50)');
  await expect(toast.locator('.ds-toast-action')).toHaveCSS('color', 'rgb(255, 255, 255)');
  await expect(toast.locator('.ds-toast-close')).toHaveCSS('color', 'rgb(255, 255, 255)');
});

test('a role has a strong line only on a surface that looks nearly the same', async ({ page }) => {
  await page.goto('/#button');
  const lines = (css = '') =>
    page.evaluate((extra) => {
      const style = document.createElement('style');
      style.textContent = extra;
      document.head.append(style);
      const button = (variant: string) =>
        document.querySelector(`.pg-demo .ds-button--${variant}`)!.outerHTML;
      const area = (attributes: string, inside: string) => `<div ${attributes}>${inside}</div>`;
      const at = (color: string, material = 'origin') =>
        `data-ds-color="${color}" data-ds-material="${material}"`;
      const both = button('primary') + button('destructive');
      const cases: Record<string, string> = {
        page: both,
        violet: area(at('violet'), both),
        primary: area(at('primary'), both),
        critical: area(at('critical'), both),
        blue: area(at('blue'), both),
        neutral: area(at('neutral'), both),
        'neutral inverted': area(at('neutral', 'inverted'), both),
        'neutral filled-2': area(at('neutral', 'filled-2'), both),
        'dark page': area('class="dark"', area(at('neutral', 'filled-1'), both)),
        'dark neutral': area('class="dark"', area(at('neutral'), both)),
        'violet vibrant': area(at('violet', 'vibrant'), both),
        'color and material apart': area(
          'data-ds-color="violet"',
          area('data-ds-material="origin"', both),
        ),
        'blue in violet': area(at('violet'), area(at('blue'), both)),
        'filled in violet': area(at('violet'), area('data-ds-material="filled-1"', both)),
        'overlay in violet': area(at('violet'), area(at('blue', 'outlined'), both)),
      };
      const result = Object.entries(cases).map(([name, html]) => {
        const host = document.createElement('div');
        host.innerHTML = html;
        document.body.append(host);
        const strong = [...host.querySelectorAll('.ds-button')].map((element) => {
          const { borderTopColor, borderTopWidth, color } = getComputedStyle(element);
          // An invalid value would remove the whole border
          if (borderTopWidth !== '1px') throw new Error(`${name}: border ${borderTopWidth}`);
          // White is written as rgb() or, when mixed, as color(srgb …)
          const numbers = (value: string) => value.match(/[\d.]+/g)!.map(Number);
          const alpha = numbers(borderTopColor)[3] ?? 1;
          if (![0, 255].includes(numbers(color)[0]!)) throw new Error(`${name}: text ${color}`);
          return alpha > 0.99 ? 'strong' : Math.round(alpha * 100);
        });
        host.remove();
        return [name, strong.join(' ')];
      });
      style.remove();
      return Object.fromEntries(result) as Record<string, string>;
    }, css);

  // `primary` is black in light and white in dark, so near to the neutral surfaces there
  expect(await lines()).toEqual({
    page: '24 24',
    violet: '24 24',
    primary: 'strong 24',
    critical: '24 strong',
    blue: '24 24',
    neutral: 'strong 24',
    'neutral inverted': 'strong 24',
    'neutral filled-2': '24 24',
    'dark page': '16 24',
    'dark neutral': 'strong 24',
    'violet vibrant': '24 24',
    'color and material apart': '24 24',
    'blue in violet': '24 24',
    'filled in violet': '24 24',
    'overlay in violet': '24 24',
  });

  // Products that point `primary` at another colour
  const violet = {
    page: '24 24',
    violet: 'strong 24',
    primary: 'strong 24',
    critical: '24 strong',
    blue: '24 24',
    neutral: '24 24',
    'neutral inverted': '24 24',
    'neutral filled-2': '24 24',
    'dark page': '24 24',
    'dark neutral': '24 24',
    'violet vibrant': '24 24',
    'color and material apart': 'strong 24',
    'blue in violet': '24 24',
    'filled in violet': '24 24',
    'overlay in violet': 'strong 24',
  };
  expect(await lines(productCss({ roles: { primary: 'violet' } }))).toEqual(violet);
  expect(await lines(productCss({ roles: { primary: 'blue' } }))).toEqual({
    ...violet,
    violet: '24 24',
    blue: 'strong 24',
    'color and material apart': '24 24',
    'blue in violet': 'strong 24',
    'overlay in violet': '24 24',
  });
});
