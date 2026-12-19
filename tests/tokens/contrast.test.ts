// @vitest-environment node
/**
 * Property 1: contrast of the semantic pairs (Requirement 2.5, pairs per design.md D9).
 * Reads the token files, resolves var() chains to HSL channels and checks WCAG contrast.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

type Declarations = Map<string, string>;
interface Rule {
  selectors: string[];
  media: string | null;
  declarations: Declarations;
}

function readCss(path: string): string {
  return readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');
}

function parseDeclarations(body: string): Declarations {
  const declarations: Declarations = new Map();
  for (const part of body.split(';')) {
    const index = part.indexOf(':');
    if (index === -1) continue;
    const name = part.slice(0, index).trim();
    const value = part.slice(index + 1).trim();
    if (name) declarations.set(name, value);
  }
  return declarations;
}

/** Minimal parser for flat rules and rules nested one level inside @media / @supports. */
function parseRules(css: string, media: string | null = null): Rule[] {
  const source = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const rules: Rule[] = [];
  let position = 0;
  while (position < source.length) {
    const open = source.indexOf('{', position);
    if (open === -1) break;
    const prelude = source.slice(position, open).trim();
    let depth = 1;
    let close = open + 1;
    for (; close < source.length && depth > 0; close++) {
      if (source[close] === '{') depth++;
      else if (source[close] === '}') depth--;
    }
    const body = source.slice(open + 1, close - 1);
    if (prelude.startsWith('@')) {
      rules.push(...parseRules(body, prelude));
    } else {
      rules.push({
        selectors: prelude.split(',').map((selector) => selector.trim()),
        media,
        declarations: parseDeclarations(body),
      });
    }
    position = close;
  }
  return rules;
}

function findRule(rules: Rule[], predicate: (rule: Rule) => boolean, label: string): Rule {
  const rule = rules.find(predicate);
  if (!rule) throw new Error(`Token block not found: ${label}`);
  return rule;
}

const baseRules = parseRules(readCss('styles/tokens/base.css'));
const semanticRules = parseRules(readCss('styles/tokens/semantic.css'));

const base = findRule(baseRules, (rule) => rule.selectors.includes(':root'), 'base :root');
const light = findRule(
  semanticRules,
  (rule) =>
    rule.media === null &&
    rule.selectors.includes('.light') &&
    rule.declarations.has('--background'),
  'light',
);
const dark = findRule(
  semanticRules,
  (rule) =>
    rule.media === null &&
    rule.selectors.includes('.dark') &&
    rule.declarations.has('--background'),
  'dark',
);
const mediaDark = findRule(
  semanticRules,
  (rule) => rule.media?.includes('prefers-color-scheme: dark') === true,
  'prefers-color-scheme: dark',
);

function resolve(name: string, scope: Declarations, seen: string[] = []): string {
  if (seen.includes(name)) throw new Error(`Cycle: ${[...seen, name].join(' -> ')}`);
  const value = scope.get(name) ?? base.declarations.get(name);
  if (value === undefined) throw new Error(`Undefined token ${name}`);
  const reference = /^var\((--[\w-]+)\)$/.exec(value);
  return reference?.[1] ? resolve(reference[1], scope, [...seen, name]) : value;
}

function luminance(channels: string): number {
  const match = /^([\d.]+)\s+([\d.]+)%\s+([\d.]+)%$/.exec(channels);
  if (!match) throw new Error(`Not an HSL channel value: ${channels}`);
  const h = Number(match[1]);
  const s = Number(match[2]) / 100;
  const l = Number(match[3]) / 100;
  const a = s * Math.min(l, 1 - l);
  const channel = (n: number): number => {
    const k = (n + h / 30) % 12;
    const srgb = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(0) + 0.7152 * channel(8) + 0.0722 * channel(4);
}

function contrast(a: string, b: string, scope: Declarations): number {
  const la = luminance(resolve(a, scope));
  const lb = luminance(resolve(b, scope));
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

const textPairs: Array<[string, string]> = [
  ['--foreground', '--background'],
  ['--card-foreground', '--card'],
  ['--popover-foreground', '--popover'],
  ['--primary-foreground', '--primary'],
  ['--secondary-foreground', '--secondary'],
  ['--muted-foreground', '--muted'],
  ['--muted-foreground', '--background'],
  ['--accent-foreground', '--accent'],
  ['--destructive-foreground', '--destructive'],
  ['--destructive', '--background'],
];
const controlPairs: Array<[string, string]> = [
  ['--ring', '--background'],
  ['--input', '--background'],
];

describe.each([
  ['light', light.declarations],
  ['dark', dark.declarations],
])('contrast (%s)', (_theme, scope) => {
  it.each(textPairs)('%s on %s is at least 4.5:1', (fg, bg) => {
    expect(contrast(fg, bg, scope)).toBeGreaterThanOrEqual(4.5);
  });

  it.each(controlPairs)('%s on %s is at least 3:1', (fg, bg) => {
    expect(contrast(fg, bg, scope)).toBeGreaterThanOrEqual(3);
  });
});

describe('theme blocks', () => {
  it('declare all 19 shadcn colour tokens in light and dark', () => {
    const names = [
      'background',
      'foreground',
      'card',
      'card-foreground',
      'popover',
      'popover-foreground',
      'primary',
      'primary-foreground',
      'secondary',
      'secondary-foreground',
      'muted',
      'muted-foreground',
      'accent',
      'accent-foreground',
      'destructive',
      'destructive-foreground',
      'border',
      'input',
      'ring',
    ].map((name) => `--${name}`);
    for (const scope of [light.declarations, dark.declarations]) {
      for (const name of names) expect(scope.has(name), name).toBe(true);
    }
  });

  it('prefers-color-scheme block equals the .dark block', () => {
    expect(Object.fromEntries(mediaDark.declarations)).toEqual(
      Object.fromEntries(dark.declarations),
    );
  });
});
