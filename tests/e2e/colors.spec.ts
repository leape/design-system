import { expect, test } from '@playwright/test';
import {
  colorScale,
  defaultTheme,
  overlays,
  productCss,
  surfaces,
  type ColorRef,
} from '../../src/colors.js';

/** Colour and material are inherited separately (docs/colors.md), in the built CSS. */
const COLORS = Object.keys(defaultTheme.colors);
const SURFACES = Object.keys(surfaces);
const OVERLAYS = Object.keys(overlays);

const critical = colorScale(defaultTheme.colors[defaultTheme.roles.critical]!).steps;

/** A step of a default colour, as the browser reports it */
function rgbOf(color: string, step: number): string {
  const hex = colorScale(defaultTheme.colors[color]!).steps[step]!;
  return `rgb(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ')})`;
}

/** The colours a surface must have, straight from the calculation */
const expected = Object.fromEntries(
  Object.entries(defaultTheme.colors).flatMap(([color, input]) => {
    const scale = colorScale(input);
    return (['light', 'dark'] as const).flatMap((theme, index) => {
      const { base, hover, hover2, on, onLine, inverse } = scale.origin[theme];
      const named = {
        origin: base,
        originHover: hover,
        originHover2: hover2,
        onOrigin: on,
        onLine,
        on,
        inverse,
        vibrant: scale.vibrant.base,
        vibrantHover: scale.vibrant.hover,
        vibrantHover2: scale.vibrant.hover2,
        edge: scale.edge[theme],
        ground: base,
        critical3: critical[3]!,
        critical6: critical[6]!,
        critical8: critical[8]!,
        black: '#000000',
        white: '#ffffff',
      };
      const hex = (ref: ColorRef) => (typeof ref === 'number' ? scale.steps[ref]! : named[ref]);
      return Object.entries(surfaces).map(([name, s]) => [
        `${theme} ${color} ${name}`,
        [
          s.bg,
          s.bgHover,
          s.text,
          s.textSoft,
          s.textSoftHover,
          s.onTextSoft,
          s.strong,
          s.strongHover,
          s.onStrong,
          s.raised,
          s.raisedHover,
          s.onRaised,
          s.icon,
          s.critical,
          s.strongLine,
          s.opaque,
        ].map((pair) => hex(pair[index]!)),
      ]);
    });
  }),
) as Record<string, string[]>;

test('colour and material are inherited separately', async ({ page }) => {
  await page.goto('/#colors');
  const result = await page.evaluate(
    ({ colors, surfaces, overlays, expected }) => {
      const tokens = [
        'bg',
        'bg-hover',
        'text',
        'text-soft',
        'text-soft-hover',
        'on-text-soft',
        'strong',
        'strong-hover',
        'on-strong',
        'raised',
        'raised-hover',
        'on-raised',
        'icon',
        'critical',
        'strong-line',
        'opaque',
        'line',
      ];
      const errors: string[] = [];
      let checked = 0;
      const add = (parent: Element, color?: string, material?: string) => {
        const element = document.createElement('div');
        if (color) element.dataset.dsColor = color;
        if (material) element.dataset.dsMaterial = material;
        parent.append(element);
        return element;
      };
      const read = (parent: Element) => {
        const probe = document.createElement('i');
        parent.append(probe);
        const values = tokens.map((token) => {
          probe.style.color = `var(--ds-color-${token})`;
          return getComputedStyle(probe).color;
        });
        probe.remove();
        return values;
      };
      const rgb = (hex: string) =>
        `rgb(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ')})`;
      let seed = 7;
      const random = (max: number) => (seed = (seed * 48271) % 2147483647) % max;
      const pick = (list: string[]) => list[random(list.length)]!;

      // The other theme goes inside the first one, so a themed subtree is covered as well
      const light = document.createElement('div');
      light.className = 'light';
      document.body.append(light);
      const dark = document.createElement('div');
      dark.className = 'dark';
      light.append(dark);

      for (const host of [light, dark]) {
        const theme = host.className;
        const plain: Record<string, string> = {};
        for (const color of colors) {
          for (const surface of surfaces) {
            const element = add(host, color, surface);
            const values = read(element);
            plain[`${color} ${surface} `] = values.join();
            const wanted = expected[`${theme} ${color} ${surface}`]!.map(rgb);
            if (wanted.join() !== values.slice(0, wanted.length).join()) {
              errors.push(`${theme} ${color} ${surface}: ${values.join()} not ${wanted.join()}`);
            }
            for (const overlay of overlays) {
              plain[`${color} ${surface} ${overlay}`] = read(add(element, '', overlay)).join();
            }
          }
        }
        for (let i = 0; i < 250; i++) {
          let color = pick(colors);
          let surface = pick(surfaces);
          let overlay = '';
          let owner = color; // the colour of the surface
          let element = add(host, color, surface);
          for (let depth = 0; depth < 5; depth++) {
            const change = random(4);
            const nextMaterial = change & 2 ? pick([...surfaces, ...overlays]) : undefined;
            // Known limit: a colour alone, inside an overlay on `origin` (docs/colors.md)
            const limit = !nextMaterial && overlay && surface === 'origin';
            const nextColor = change & 1 && !limit ? pick(colors) : undefined;
            if (nextColor) color = nextColor;
            if (nextMaterial && surfaces.includes(nextMaterial)) {
              surface = nextMaterial;
              overlay = '';
            } else if (nextMaterial) overlay = nextMaterial;
            if (!overlay) owner = color;
            element = add(element, nextColor, nextMaterial);
            checked++;
            const source = overlay && surface === 'origin' ? owner : color;
            // A raised background has the colour of the element, not of the surface
            const other = plain[`${color} ${surface} ${overlay}`]!.split(/,(?=rgb|color)/);
            const wanted = plain[`${source} ${surface} ${overlay}`]!.split(/,(?=rgb|color)/).map(
              (value, index) => (tokens[index]!.includes('raised') ? other[index] : value),
            );
            if (read(element).join() !== wanted.join()) {
              errors.push(`${theme} nested: ${color} ${surface} ${overlay}`);
            }
          }
        }
      }
      light.remove();
      return { checked, errors: errors.slice(0, 5) };
    },
    { colors: COLORS, surfaces: SURFACES, overlays: OVERLAYS, expected },
  );
  expect(result).toEqual({ checked: 2500, errors: [] });
});

test('roles use the colour they stand for, without any attribute it is neutral', async ({
  page,
}) => {
  await page.goto('/#colors');
  const values = await page.evaluate((roles) => {
    const origin = (color: string) => {
      const element = document.createElement('div');
      element.dataset.dsColor = color;
      document.body.append(element);
      const value = getComputedStyle(element).getPropertyValue('--ds-color-origin');
      element.remove();
      return value;
    };
    return {
      roles: Object.entries(roles).filter(([role, color]) => origin(role) !== origin(color)),
      root:
        getComputedStyle(document.documentElement).getPropertyValue('--ds-color-origin') ===
        origin('neutral'),
    };
  }, defaultTheme.roles);
  expect(values).toEqual({ roles: [], root: true });
});

test('the CSS of a product changes its colours and leaves the others alone', async ({ page }) => {
  await page.goto('/#colors');
  const read = () =>
    page.evaluate(() => {
      const origin = (element: Element) =>
        getComputedStyle(element).getPropertyValue('--ds-color-origin').trim();
      const root = document.documentElement;
      const values: Record<string, string> = { root: origin(root) };
      for (const color of ['neutral', 'primary', 'violet', 'critical', 'ocean']) {
        const element = document.createElement('div');
        element.dataset.dsColor = color;
        document.body.append(element);
        values[color] = origin(element);
        element.remove();
      }
      // The attribute on <html> wins over the neutral default, which the product loads later
      root.dataset.dsColor = 'yellow';
      values.yellowRoot = origin(root);
      delete root.dataset.dsColor;
      return values;
    });

  const before = await read();
  await page.addStyleTag({
    content: productCss({
      colors: { ocean: '#0a6e8a', gray: '#223344' },
      roles: { primary: 'ocean' },
    }),
  });
  expect(await read()).toEqual({
    ...before,
    root: '#223344',
    neutral: '#223344',
    primary: '#0a6e8a',
    ocean: '#0a6e8a',
  });
});

test('layers keep their own colours, whatever area the page is', async ({ page }) => {
  for (const [hash, trigger, layer] of [
    ['dialog', 'Open dialog', '.ds-dialog'],
    ['sheet', 'Open sheet', '.ds-sheet'],
    ['popover', 'Native bottom', '#native-popover-bottom'],
  ] as const) {
    await page.goto(`/#${hash}`);
    await page.evaluate(() => {
      document.documentElement.dataset.dsColor = 'blue';
      document.documentElement.dataset.dsMaterial = 'origin';
    });
    await page.getByRole('button', { name: trigger, exact: true }).click();
    const element = page.locator(layer);
    await expect(element).toBeVisible();
    // gray, filled-1
    await expect(element, hash).toHaveCSS('background-color', rgbOf('gray', 14));
    await expect(element, hash).toHaveCSS('color', rgbOf('gray', 1));
  }
});

test('the focus ring and errors can be seen in every area', async ({ page }) => {
  await page.goto('/#colors');
  const box = page.locator('.pg-demo').filter({ hasText: 'Cards and fields in an area' });
  for (const [area, ring, error] of [
    ['turquoise, filled-2', rgbOf('turquoise', 1), rgbOf('red', 6)],
    ['violet, inverted', rgbOf('violet', 14), rgbOf('red', 8)],
    ['yellow, vibrant', 'rgb(0, 0, 0)', rgbOf('red', 3)],
    ['blue, origin', 'rgb(255, 255, 255)', 'rgb(255, 255, 255)'],
  ] as const) {
    const [color, material] = area.split(', ') as [string, string];
    await box.getByLabel('color', { exact: true }).selectOption(color);
    await box.getByLabel('material', { exact: true }).selectOption(material);
    const email = box.getByLabel('Email');
    await expect(email, area).toHaveCSS('border-top-color', error);
    await email.focus();
    await expect(email, area).toHaveCSS('outline-color', ring);
    await expect(email, area).toHaveCSS('outline-style', 'solid');
  }
});

test('the colours page shows every step, and an area in the chosen colour and material', async ({
  page,
}) => {
  await page.goto('/#colors');
  const steps = page.locator('.pg-palette-steps');
  await expect(steps).toHaveCount(Object.keys(defaultTheme.colors).length);
  for (const [index, name] of Object.keys(defaultTheme.colors).entries()) {
    const found = await steps
      .nth(index)
      .locator('span')
      .evaluateAll((spans) => spans.map((span) => getComputedStyle(span).backgroundColor));
    expect(found, name).toEqual(Array.from({ length: 15 }, (_, step) => rgbOf(name, step)));
  }

  const demo = page.locator('.pg-demo').filter({ hasText: 'text-soft, text in the colour' });
  await demo.getByLabel('color', { exact: true }).selectOption('violet');
  await demo.getByLabel('material', { exact: true }).selectOption('inverted');
  const area = demo.locator('.pg-area');
  await expect(area).toHaveCSS('background-color', rgbOf('violet', 0));
  await expect(area.locator('.pg-tone-soft')).toHaveCSS('color', rgbOf('violet', 8));
  await expect(area.locator('.pg-tone-icon')).toHaveCSS('color', rgbOf('violet', 7));
});
