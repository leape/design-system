// @vitest-environment node
/**
 * Colour steps and materials (docs/colors.md): every colour a product may enter has to work, so
 * the contrast is checked for colours from all over sRGB, not only for the default ones.
 */
import { readFileSync } from 'node:fs';
import { format } from 'prettier';
import { describe, expect, it } from 'vitest';
import {
  colorScale,
  contrast,
  defaultTheme,
  LIGHTNESS,
  overlays,
  productCss,
  productTheme,
  surfaces,
  themeCss,
  toLch,
  type ColorRef,
  type ColorScale,
  type ColorTheme,
  type Surface,
  type SurfaceName,
} from '../../src/colors.js';

const byte = (v: number) =>
  Math.min(255, Math.max(0, Math.round(v)))
    .toString(16)
    .padStart(2, '0');

/** Every 32nd value per channel, and all greys */
function sampleColors(): string[] {
  const levels = Array.from({ length: 9 }, (_, i) => byte(i * 32));
  const grid = levels.flatMap((r) => levels.flatMap((g) => levels.map((b) => `#${r}${g}${b}`)));
  return [...new Set([...grid, ...Array.from({ length: 256 }, (_, i) => `#${byte(i).repeat(3)}`)])];
}

const samples = new Map(sampleColors().map((hex) => [hex, colorScale(hex)]));
const defaults = new Map(
  Object.entries(defaultTheme.colors).map(([name, input]) => [name, colorScale(input)]),
);

const THEMES = ['light', 'dark'] as const;
type Theme = (typeof THEMES)[number];

const critical = defaults.get(defaultTheme.roles.critical)!;

/** `surfaceScale` owns the text on `origin`, also when an overlay there has another colour. */
function hexOf(ref: ColorRef, scale: ColorScale, surfaceScale: ColorScale, theme: Theme): string {
  if (typeof ref === 'number') return scale.steps[ref]!;
  const { base, hover, hover2, on: onOrigin } = scale.origin[theme];
  const { on, onLine, inverse } = surfaceScale.origin[theme];
  return {
    origin: base,
    originHover: hover,
    originHover2: hover2,
    onOrigin,
    onLine,
    on,
    inverse,
    vibrant: scale.vibrant.base,
    vibrantHover: scale.vibrant.hover,
    vibrantHover2: scale.vibrant.hover2,
    edge: scale.edge[theme],
    ground: surfaceScale.origin[theme].base,
    critical3: critical.steps[3]!,
    critical6: critical.steps[6]!,
    critical8: critical.steps[8]!,
    black: '#000000',
    white: '#ffffff',
  }[ref];
}

const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const blend = (top: string, under: string, opacity: number) =>
  '#' +
  channels(top)
    .map((v, i) => byte(v * opacity + channels(under)[i]! * (1 - opacity)))
    .join('');

type Worst = { ratio: number; where: string };

/** The lowest contrast of text (needs 4.5) and icons (need 3) over all given colours. */
function lowest(scales: Map<string, ColorScale>, grounds: Map<string, ColorScale>) {
  const worst = { text: { ratio: 21, where: '' }, icon: { ratio: 21, where: '' } };
  const note = (kind: 'text' | 'icon', fg: string, bg: string, where: () => string) => {
    const ratio = contrast(fg, bg);
    if (!(ratio >= worst[kind].ratio)) worst[kind] = { ratio, where: where() } satisfies Worst;
  };
  THEMES.forEach((theme, index) => {
    for (const [surfaceName, surface] of Object.entries(surfaces) as [SurfaceName, Surface][]) {
      for (const [name, scale] of scales) {
        const check = (ground: ColorScale, bg: string, bgHover: string, label: string) => {
          const fg = (ref: ColorRef) => hexOf(ref, scale, ground, theme);
          const where = () => `${name} ${theme} ${label}`;
          note('text', fg(surface.text[index]!), bg, where);
          note('text', fg(surface.text[index]!), bgHover, where);
          note('text', fg(surface.textSoft[index]!), bg, where);
          note('text', fg(surface.textSoftHover[index]!), bgHover, where);
          note('text', fg(surface.onTextSoft[index]!), fg(surface.textSoft[index]!), where);
          note('text', fg(surface.onStrong[index]!), fg(surface.strong[index]!), where);
          note('text', fg(surface.onStrong[index]!), fg(surface.strongHover[index]!), where);
          note('text', fg(surface.onRaised[index]!), fg(surface.raised[index]!), where);
          note('text', fg(surface.onRaised[index]!), fg(surface.raisedHover[index]!), where);
          // The selected label of a SegmentedControl, and the options of a Select
          note('text', fg(surface.text[index]!), fg(surface.opaque[index]!), where);
          note('text', fg(surface.critical[index]!), bg, () => `${where()} (critical)`);
          note('icon', fg(surface.icon[index]!), bg, where);
          note('icon', fg(surface.strongLine[index]!), bg, () => `${where()} (strongLine)`);
        };
        check(
          scale,
          hexOf(surface.bg[index]!, scale, scale, theme),
          hexOf(surface.bgHover[index]!, scale, scale, theme),
          surfaceName,
        );
        // Overlays, on a surface of the same and of other colours
        for (const [groundName, ground] of [[name, scale] as const, ...grounds]) {
          const under = hexOf(surface.bg[index]!, ground, ground, theme);
          const tint = hexOf(surface.tint[index]!, scale, ground, theme);
          for (const [overlayName, { opacity, hoverOpacity }] of Object.entries(overlays)) {
            check(
              ground,
              blend(tint, under, opacity),
              blend(tint, under, hoverOpacity),
              `${overlayName} on ${surfaceName} in ${groundName}`,
            );
          }
        }
      }
    }
  });
  return worst;
}

describe('contrast', () => {
  it.each([
    ['the default colours', defaults, defaults],
    [`${samples.size} other colours`, samples, new Map([...defaults].slice(0, 3))],
  ])(
    'is enough on every material for %s',
    (_label, scales, grounds) => {
      const { text, icon } = lowest(scales, grounds);
      expect(text.ratio, text.where).toBeGreaterThanOrEqual(4.5);
      expect(icon.ratio, icon.where).toBeGreaterThanOrEqual(3);
    },
    60_000,
  );
});

describe('lines', () => {
  it('are the text colour, 24 % of it on dark and 16 % on light backgrounds', () => {
    THEMES.forEach((theme, index) => {
      for (const [name, surface] of Object.entries(surfaces) as [SurfaceName, Surface][]) {
        for (const [color, scale] of samples) {
          const hex = (ref: ColorRef) => hexOf(ref, scale, scale, theme);
          const line = surface.line[index]!;
          const [ref, opacity] = Array.isArray(line) ? line : [line, 1];
          const text = hex(surface.text[index]!);
          const lightText = toLch(text).l > 50;
          const alpha = Array.isArray(line) ? opacity : parseInt(hex(ref).slice(7), 16) / 255;
          expect(hex(ref).slice(0, 7), `${name} ${theme} ${color}`).toBe(text);
          expect(alpha, `${name} ${theme} ${color}`).toBeCloseTo(lightText ? 0.24 : 0.16, 2);
        }
      }
    });
  });
});

describe('steps', () => {
  it('are equally light in every colour', () => {
    for (const [name, { steps }] of samples) {
      expect(steps, name).toHaveLength(LIGHTNESS.length);
      // The lightest step is closer to white for less colourful input
      steps.slice(0, -1).forEach((hex, step) => {
        expect(Math.abs(toLch(hex).l - LIGHTNESS[step]!), `${name} ${step}`).toBeLessThan(0.5);
      });
      expect(toLch(steps.at(-1)!).l, name).toBeGreaterThan(97.5);
    }
  });

  it('have a hover that can be seen for every colour', () => {
    for (const [name, { origin }] of samples) {
      expect(contrast(origin.light.base, origin.light.hover), name).toBeGreaterThan(1.1);
    }
  });
});

describe('themeCss', () => {
  it('matches styles/tokens/color.css (run `npm run colors`)', async () => {
    const file = readFileSync(new URL('../../styles/tokens/color.css', import.meta.url), 'utf8');
    const css = await format(themeCss(defaultTheme), {
      parser: 'css',
      singleQuote: true,
      printWidth: 100,
    });
    expect(file).toBe(css);
  });

  it('lets a product use its own colours and roles', () => {
    const css = themeCss({
      colors: { ...defaultTheme.colors, ocean: '#0a6e8a' },
      roles: { ...defaultTheme.roles, primary: 'ocean' },
    });
    expect(css).toContain("[data-ds-color='ocean'],\n[data-ds-color='primary'] {");
    expect(css).toContain("[data-ds-color='brand'] {");
  });

  it.each<[string, Partial<ColorTheme>, RegExp]>([
    [
      'a role without its colour',
      { roles: { ...defaultTheme.roles, critical: 'ruby' } },
      /"critical" uses "ruby"/,
    ],
    ['a colour named like a role', { colors: { primary: '#123456' } }, /"primary" is a role/],
    ['a colour named like the accent', { colors: { accent: '#123456' } }, /set roles\.accent/],
    ['a value that is not a colour', { colors: { ...defaultTheme.colors, ocean: 'blue' } }, /blue/],
    ['a name CSS cannot use', { colors: { 'my color': '#123456' } }, /my color/],
  ])('refuses %s', (_label, change, message) => {
    expect(() => themeCss({ ...defaultTheme, ...change })).toThrow(message);
  });
});

describe('the strong line of a button', () => {
  const on = (css: string) =>
    [...css.matchAll(/--ds-near-([\w-]+): \* 0;/g)].map((match) => match[1]);

  it('is for every colour that looks nearly like the button, whatever its name', () => {
    // Almost the blue of the design system, and a clearly different one
    const near = productCss({ colors: { sky: '#2864e8' }, roles: { primary: 'blue' } });
    expect(near).toMatch(/\[data-ds-color='sky'\][^{]*\{\s*--ds-near-primary-origin: \* 0;/);
    const far = productCss({ colors: { ocean: '#0a6e8a' }, roles: { primary: 'blue' } });
    expect(far).not.toMatch(/\[data-ds-color='ocean'\][^{]*\{[^}]*primary-origin: \* 0;/);
  });

  it('is left out of the CSS of a product that changes nothing about it', () => {
    expect(productCss({ roles: { accent: 'blue' } })).not.toContain('--ds-near-primary');
    expect(on(productCss({}))).toEqual([]);
  });
});

describe('colours of a product', () => {
  const selectors = (css: string) =>
    [...css.matchAll(/^(.+) \{$|^(.+),$/gm)].map((match) => match[1] ?? match[2]);
  /** Without the switches for the line of a button, which a changed `primary` needs for every colour */
  const colorsOf = (css: string) =>
    selectors(css).filter(
      (selector) => !selector!.startsWith(':where([') && !selector!.includes(':not('),
    );

  it('contain only what the product changes, and the colour a role had before', () => {
    expect(colorsOf(productCss({ colors: { ocean: '#0a6e8a' } }))).toEqual([
      "[data-ds-color='ocean']",
    ]);
    expect(
      colorsOf(productCss({ colors: { ocean: '#0a6e8a' }, roles: { primary: 'ocean' } })),
    ).toEqual(["[data-ds-color='brand']", "[data-ds-color='ocean']", "[data-ds-color='primary']"]);
    expect(colorsOf(productCss({ roles: { primary: 'blue' } }))).toEqual([
      "[data-ds-color='brand']",
      "[data-ds-color='blue']",
      "[data-ds-color='primary']",
      "[data-ds-color='info']",
    ]);
    expect(selectors(productCss({}))).toEqual([]);
  });

  it('take the roles along when a colour of the design system gets another value', () => {
    expect(colorsOf(productCss({ colors: { gray: '#70757a' } }))).toEqual([
      ':where(:root)',
      "[data-ds-color='gray']",
      "[data-ds-color='neutral']",
    ]);
  });

  it('keep the other roles of the design system', () => {
    expect(productTheme({ roles: { primary: 'blue', info: undefined } }).roles).toEqual({
      ...defaultTheme.roles,
      primary: 'blue',
    });
  });

  it('refuse unknown roles', () => {
    const roles = { brand: 'blue' } as object;
    expect(() => productCss({ roles })).toThrow(/"brand" is not a role/);
  });
});
