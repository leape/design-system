/**
 * Colour steps, roles and materials, and the CSS made from them (docs/colors.md).
 *
 * `npm run colors` writes styles/tokens/color.css from `defaultTheme`. Kept free of imports, so
 * Node can run this file without a build.
 */

// --- Colour maths: CIELUV, D65 ---

type Rgb = [number, number, number];

const WHITE_U = 0.1978398;
const WHITE_V = 0.4683363;

const toLinear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const toGamma = (v: number) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);

function parseHex(hex: string): Rgb {
  if (!/^#[\da-f]{6}$/i.test(hex)) throw new Error(`Not a colour in the form #rrggbb: ${hex}`);
  const channel = (start: number) => parseInt(hex.slice(start, start + 2), 16) / 255;
  return [channel(1), channel(3), channel(5)];
}

const toHex = (rgb: Rgb) =>
  '#' +
  rgb
    .map((v) =>
      Math.round(255 * Math.min(1, Math.max(0, v)))
        .toString(16)
        .padStart(2, '0'),
    )
    .join('');

/** WCAG contrast of two colours, 1 to 21. */
export function contrast(a: string, b: string): number {
  const luminance = (hex: string) => {
    const [r, g, b] = parseHex(hex);
    return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
  };
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

function lchToLinear(l: number, c: number, h: number): Rgb {
  if (l <= 0) return [0, 0, 0];
  const angle = (h * Math.PI) / 180;
  const u = (c * Math.cos(angle)) / (13 * l) + WHITE_U;
  const v = (c * Math.sin(angle)) / (13 * l) + WHITE_V;
  const y = l > 8 ? ((l + 16) / 116) ** 3 : l / 903.2963;
  const x = (y * 9 * u) / (4 * v);
  const z = (y * (12 - 3 * u - 20 * v)) / (4 * v);
  return [
    3.2409699 * x - 1.5373832 * y - 0.4986108 * z,
    -0.9692436 * x + 1.8759675 * y + 0.0415551 * z,
    0.0556301 * x - 0.203977 * y + 1.0569715 * z,
  ];
}

function lchToHex(l: number, c: number, h: number): string {
  const [r, g, b] = lchToLinear(l, c, h);
  return toHex([toGamma(Math.max(0, r)), toGamma(Math.max(0, g)), toGamma(Math.max(0, b))]);
}

type Lch = { l: number; c: number; h: number };

/** Lightness 0 to 100, colourfulness and hue of a colour. */
export function toLch(hex: string): Lch {
  const [r, g, b] = parseHex(hex).map(toLinear) as Rgb;
  const x = 0.4123908 * r + 0.3575843 * g + 0.1804808 * b;
  const y = 0.212639 * r + 0.7151687 * g + 0.0721923 * b;
  const z = 0.0193308 * r + 0.1191948 * g + 0.9505322 * b;
  const sum = x + 15 * y + 3 * z;
  if (sum === 0) return { l: 0, c: 0, h: 0 };
  const l = y > 0.0088565 ? 116 * Math.cbrt(y) - 16 : 903.2963 * y;
  const u = 13 * l * ((4 * x) / sum - WHITE_U);
  const v = 13 * l * ((9 * y) / sum - WHITE_V);
  return { l, c: Math.hypot(u, v), h: ((Math.atan2(v, u) * 180) / Math.PI + 360) % 360 };
}

const maxChromaCache = new Map<string, number>();

/** The highest colourfulness sRGB can show for a lightness and hue. */
function maxChroma(l: number, h: number): number {
  const key = `${l}|${h.toFixed(2)}`;
  const cached = maxChromaCache.get(key);
  if (cached !== undefined) return cached;
  let low = 0;
  let high = 220;
  for (let i = 0; i < 22; i++) {
    const middle = (low + high) / 2;
    const fits = lchToLinear(l, middle, h).every((v) => v >= -1e-4 && v <= 1.0001);
    if (fits) low = middle;
    else high = middle;
  }
  maxChromaCache.set(key, low);
  return low;
}

// --- Steps ---

/** Lightness of the steps 0 (dark) to 14 (light), the same for every colour. */
export const LIGHTNESS = [4, 8, 14, 20, 26, 32, 40, 49.5, 60, 70, 80, 90, 94, 95, 98] as const;

/** The first light step. From here on colourfulness is evened out between the colours. */
const FIRST_LIGHT_STEP = 10;

/** Light steps keep at least this share of the colourfulness their hue can show. */
const KEEP = 0.5;

/** The colourfulness every hue can reach on a step. */
const SHARED_CHROMA = LIGHTNESS.map((l) =>
  Math.min(...Array.from({ length: 72 }, (_, i) => maxChroma(l, i * 5))),
);

/** What `origin` needs: the colour itself, its hover and the text on it. */
type Origin = {
  base: string;
  hover: string;
  hover2: string;
  on: string;
  onLine: string;
  inverse: string;
};

export type ColorScale = {
  /** Steps 0 (dark) to 14 (light) */
  steps: string[];
  origin: { light: Origin; dark: Origin };
  vibrant: { base: string; hover: string; hover2: string };
  /** The colour itself, or a stronger step if it hardly stands out from a plain surface */
  edge: { light: string; dark: string };
};

/** One colour, or one per theme. `scale` is the colour the steps come from, `light` by default. */
export type ColorInput = string | { light: string; dark: string; scale?: string | undefined };

/*
 * Lines are the text colour, see-through. Thin lines look weaker on a dark background, so they get
 * more contrast there. That depends only on the background, not on theme, colour or material.
 */
const LINE_ON_LIGHT = 0.16;
const LINE_ON_DARK = 0.24;

const translucent = (hex: string, opacity: number) =>
  hex +
  Math.round(opacity * 255)
    .toString(16)
    .padStart(2, '0');

/** Text is black or white, whichever has more contrast. Hover moves away from the text. */
function originOf(base: string): Origin {
  const { l, c, h } = toLch(base);
  const whiteText = contrast('#ffffff', base) >= contrast('#000000', base);
  // Nearly black and nearly white have no room left in that direction
  const darker = whiteText ? l > 16 : l > 86;
  const moved = (by: number) => {
    const to = l + (darker ? -by : by);
    return lchToHex(to, Math.min(c, maxChroma(to, h)), h);
  };
  return {
    base,
    hover: moved(8),
    hover2: moved(16),
    on: whiteText ? '#ffffff' : '#000000',
    onLine: whiteText
      ? translucent('#ffffff', LINE_ON_DARK)
      : translucent('#000000', LINE_ON_LIGHT),
    inverse: whiteText ? '#000000' : '#ffffff',
  };
}

/** Builds all steps of a colour from one value. The same rule applies to every colour. */
export function colorScale(input: ColorInput): ColorScale {
  const {
    light,
    dark,
    scale = light,
  } = typeof input === 'string' ? { light: input, dark: input } : input;
  const source = toLch(scale);
  const room = maxChroma(source.l, source.h);
  // Next to black and white there is no room for colour, so the hue there means nothing
  const saturation = source.c < 0.5 || room < 0.5 ? 0 : Math.min(1, source.c / room);

  // Warm yellows turn apricot when they get lighter; the light steps move them towards yellow
  const warmth = source.h > 45 && source.h < 76 ? Math.min(1, (source.h - 45) / 15) : 0;
  const hueAt = (l: number) =>
    source.h + warmth * (76 - source.h) * Math.min(1, Math.max(0, (l - 70) / 20));

  // The less colourful, the closer the lightest step is to white
  const lightest = 100 - 2 * Math.min(1, Math.max(0, saturation - 0.1) / 0.2);
  const lightness = LIGHTNESS.map((l, step) => (step === LIGHTNESS.length - 1 ? lightest : l));

  const chroma = lightness.map((l, step) => {
    const own = maxChroma(l, hueAt(l)) * saturation;
    if (step < FIRST_LIGHT_STEP) return own;
    return Math.min(own, Math.max(SHARED_CHROMA[step]!, Math.min(source.c, own * KEEP)));
  });
  // Never less colourful towards the darker steps
  for (let step = LIGHTNESS.length - 2; step >= FIRST_LIGHT_STEP; step--) {
    const l = lightness[step]!;
    const own = maxChroma(l, hueAt(l)) * saturation;
    chroma[step] = Math.min(own, Math.max(chroma[step]!, chroma[step + 1]!));
  }

  // The most colourful form that is light enough for black text
  let vibrantL = 65;
  for (let l = 65; l <= 85; l++) {
    if (maxChroma(l, source.h) > maxChroma(vibrantL, source.h)) vibrantL = l;
  }
  const vibrantAt = (l: number) => lchToHex(l, maxChroma(l, source.h) * saturation, source.h);

  const steps = lightness.map((l, step) => lchToHex(l, chroma[step]!, hueAt(l)));
  const edge = (base: string, surface: number) =>
    contrast(base, steps[surface]!) >= 3.1 ? base : steps[7]!;

  return {
    steps,
    edge: { light: edge(light, 11), dark: edge(dark, 3) },
    origin: { light: originOf(light), dark: originOf(dark) },
    vibrant: {
      base: vibrantAt(vibrantL),
      hover: vibrantAt(vibrantL - 8),
      hover2: vibrantAt(vibrantL - 15),
    },
  };
}

// --- Materials ---

/** A step, or a named colour of the scale. */
export type ColorRef =
  | number
  | 'origin'
  | 'originHover'
  | 'originHover2'
  | 'onOrigin'
  | 'on'
  | 'onLine'
  | 'inverse'
  | 'vibrant'
  | 'vibrantHover'
  | 'vibrantHover2'
  | 'edge'
  | 'ground'
  | 'critical3'
  | 'critical6'
  | 'critical8'
  | 'black'
  | 'white';
/** Opaque, or `[colour, opacity]`. */
export type Paint = ColorRef | [ColorRef, number];
/** Light and dark theme. */
export type Pair<T = Paint> = [light: T, dark: T];

export type Surface = {
  bg: Pair<ColorRef>;
  bgHover: Pair<ColorRef>;
  text: Pair<ColorRef>;
  /** Softer text in the colour, grey in a neutral area */
  textSoft: Pair<ColorRef>;
  textSoftHover: Pair<ColorRef>;
  /** Text on `textSoft` as a background */
  onTextSoft: Pair<ColorRef>;
  /** Background that stands out from the surface, e.g. for a selected chip, and the text on it */
  strong: Pair<ColorRef>;
  strongHover: Pair<ColorRef>;
  onStrong: Pair<ColorRef>;
  /** Background one step away from the surface, e.g. for a `filled` Button, and the text on it */
  raised: Pair<ColorRef>;
  raisedHover: Pair<ColorRef>;
  onRaised: Pair<ColorRef>;
  /** Icons and field borders */
  icon: Pair<ColorRef>;
  line: Pair;
  /** Errors, always in the colour of the role `critical` */
  critical: Pair<ColorRef>;
  /** Edge of `strong` where nothing else shows the shape, e.g. a checkbox */
  strongLine: Pair<ColorRef>;
  /** The surface itself, also inside an overlay. For layers that cover something. */
  opaque: Pair<ColorRef>;
  /** Overlays tint the surface with this colour */
  tint: Pair<ColorRef>;
};

const filled = {
  text: [1, 12],
  textSoft: [6, 8],
  textSoftHover: [4, 10],
  onTextSoft: [14, 0],
  strong: ['origin', 'origin'],
  strongHover: ['originHover', 'originHover'],
  onStrong: ['onOrigin', 'onOrigin'],
  onRaised: [1, 12],
  icon: [7, 7],
  line: [
    [1, LINE_ON_LIGHT],
    [12, LINE_ON_DARK],
  ],
  critical: ['critical6', 'critical8'],
  strongLine: ['edge', 'edge'],
  tint: [6, 9],
} satisfies Partial<Surface>;

/** Materials with a background of their own. They set every colour. */
export const surfaces = {
  'filled-1': {
    bg: [14, 0],
    bgHover: [12, 2],
    raised: [13, 1],
    raisedHover: [11, 3],
    opaque: [14, 0],
    ...filled,
  },
  'filled-2': {
    bg: [13, 1],
    bgHover: [11, 3],
    raised: [11, 3],
    raisedHover: [10, 4],
    opaque: [13, 1],
    ...filled,
  },
  inverted: {
    bg: [0, 14],
    bgHover: [2, 12],
    text: [14, 3],
    textSoft: [8, 6],
    textSoftHover: [10, 4],
    onTextSoft: [0, 14],
    strong: [8, 6],
    strongHover: [10, 4],
    onStrong: [0, 14],
    raised: [2, 13],
    raisedHover: [4, 11],
    onRaised: [14, 3],
    icon: [7, 7],
    line: [
      [14, LINE_ON_DARK],
      [3, LINE_ON_LIGHT],
    ],
    critical: ['critical8', 'critical6'],
    strongLine: [8, 6],
    opaque: [0, 14],
    tint: [9, 6],
  },
  vibrant: {
    bg: ['vibrant', 'vibrant'],
    bgHover: ['vibrantHover', 'vibrantHover'],
    text: ['black', 'black'],
    textSoft: [3, 3],
    textSoftHover: [1, 1],
    onTextSoft: [14, 14],
    strong: [3, 3],
    strongHover: [1, 1],
    onStrong: [14, 14],
    raised: ['vibrantHover', 'vibrantHover'],
    raisedHover: ['vibrantHover2', 'vibrantHover2'],
    onRaised: ['black', 'black'],
    icon: [3, 3],
    line: [
      ['black', LINE_ON_LIGHT],
      ['black', LINE_ON_LIGHT],
    ],
    critical: ['critical3', 'critical3'],
    strongLine: [3, 3],
    opaque: ['vibrant', 'vibrant'],
    tint: ['white', 'white'],
  },
  origin: {
    bg: ['origin', 'origin'],
    bgHover: ['originHover', 'originHover'],
    text: ['on', 'on'],
    textSoft: ['on', 'on'],
    textSoftHover: ['on', 'on'],
    onTextSoft: ['inverse', 'inverse'],
    strong: ['on', 'on'],
    strongHover: ['on', 'on'],
    onStrong: ['inverse', 'inverse'],
    raised: ['originHover', 'originHover'],
    raisedHover: ['originHover2', 'originHover2'],
    onRaised: ['onOrigin', 'onOrigin'],
    icon: ['on', 'on'],
    line: ['onLine', 'onLine'],
    critical: ['on', 'on'],
    strongLine: ['on', 'on'],
    opaque: ['ground', 'ground'],
    tint: ['inverse', 'inverse'],
  },
} satisfies Record<string, Surface>;

/** See-through materials. They keep the text, icon and line of the surface and only tint it. */
export const overlays = {
  outlined: { opacity: 0, hoverOpacity: 0.16, line: true },
  'semi-transparent': { opacity: 0.08, hoverOpacity: 0.16, line: false },
  transparent: { opacity: 0, hoverOpacity: 0.16, line: false },
} satisfies Record<string, { opacity: number; hoverOpacity: number; line: boolean }>;

export type SurfaceName = keyof typeof surfaces;
export type OverlayName = keyof typeof overlays;
export type Material = SurfaceName | OverlayName;

// --- Theme ---

/** Meanings that always exist. Components use these, never the name of a colour. */
export const roleNames = [
  'neutral',
  'primary',
  'accent',
  'info',
  'success',
  'warning',
  'critical',
] as const;
export type ColorRole = (typeof roleNames)[number];

/** A role, a colour of the design system, or one the product has added. */
export type ColorName =
  | ColorRole
  | 'gray'
  | 'brand'
  | 'yellow'
  | 'orange'
  | 'red'
  | 'pink'
  | 'violet'
  | 'blue'
  | 'turquoise'
  | 'green'
  | (string & {});

export type ColorTheme = {
  /** Any number of colours with any name */
  colors: Record<string, ColorInput>;
  /** The colour each role uses */
  roles: Record<ColorRole, string>;
};

export const defaultTheme: ColorTheme = {
  colors: {
    gray: { light: '#18181b', dark: '#fafafa', scale: '#71717a' },
    brand: { light: '#000000', dark: '#ffffff' },
    yellow: '#ffd400',
    orange: '#f57c00',
    red: '#d92632',
    pink: '#e0408f',
    violet: '#7c3aed',
    blue: '#2563eb',
    turquoise: '#0d9488',
    green: '#4d9f3a',
  },
  roles: {
    neutral: 'gray',
    primary: 'brand',
    accent: 'violet',
    info: 'blue',
    success: 'green',
    warning: 'yellow',
    critical: 'red',
  },
};

// --- CSS ---

const refVar: Record<Exclude<ColorRef, number>, Pair<string>> = {
  origin: ['var(--ds-color-origin)', 'var(--ds-color-origin-dark)'],
  originHover: ['var(--ds-color-origin-hover)', 'var(--ds-color-origin-hover-dark)'],
  originHover2: ['var(--ds-color-origin-hover-2)', 'var(--ds-color-origin-hover-2-dark)'],
  onOrigin: ['var(--ds-color-on-origin)', 'var(--ds-color-on-origin-dark)'],
  on: ['var(--ds-surface-on)', 'var(--ds-surface-on-dark)'],
  onLine: ['var(--ds-surface-on-line)', 'var(--ds-surface-on-line-dark)'],
  inverse: ['var(--ds-surface-inverse)', 'var(--ds-surface-inverse-dark)'],
  vibrant: ['var(--ds-color-vibrant)', 'var(--ds-color-vibrant)'],
  vibrantHover: ['var(--ds-color-vibrant-hover)', 'var(--ds-color-vibrant-hover)'],
  vibrantHover2: ['var(--ds-color-vibrant-hover-2)', 'var(--ds-color-vibrant-hover-2)'],
  edge: ['var(--ds-color-edge)', 'var(--ds-color-edge-dark)'],
  ground: ['var(--ds-surface-origin)', 'var(--ds-surface-origin-dark)'],
  critical3: ['var(--ds-critical-3)', 'var(--ds-critical-3)'],
  critical6: ['var(--ds-critical-6)', 'var(--ds-critical-6)'],
  critical8: ['var(--ds-critical-8)', 'var(--ds-critical-8)'],
  black: ['#000', '#000'],
  white: ['#fff', '#fff'],
};

function paint(value: Paint, theme: 0 | 1): string {
  if (Array.isArray(value)) return fade(paint(value[0], theme), value[1]);
  return typeof value === 'number' ? `var(--ds-color-${value})` : refVar[value][theme];
}

const fade = (color: string, opacity: number) =>
  opacity === 0 ? 'transparent' : `color-mix(in srgb, ${color} ${opacity * 100}%, transparent)`;

function themed([light, dark]: Pair): string {
  const values = [paint(light, 0), paint(dark, 1)];
  return values[0] === values[1] ? values[0]! : `light-dark(${values.join(', ')})`;
}

const surfaceNames = Object.keys(surfaces) as SurfaceName[];
const overlayNames = Object.keys(overlays) as OverlayName[];

/*
 * Switches: `initial` makes var() use its fallback, an empty value adds nothing. Listing one
 * var() per material therefore leaves exactly the value of the current one. Unlike colours,
 * switches can be inherited and still be combined with another colour further down.
 */
const switches = (prefix: string, names: readonly string[], on: string) =>
  names.map((name) => `--ds-${prefix}-${name}: ${name === on ? 'initial' : ''};`).join(' ');

const bySurface = (key: keyof Surface) =>
  surfaceNames
    .map((name) => `var(--ds-on-${name}, ${themed((surfaces[name] as Surface)[key])})`)
    .join(' ');

/** The value of the surface, or that of the overlay on it */
const byLayer = (surface: string, overlay: (name: OverlayName) => string) =>
  [
    `var(--ds-over-none, ${surface})`,
    ...overlayNames.map((name) => `var(--ds-over-${name}, ${overlay(name)})`),
  ].join(' ');

const colorSelector = (name: string) => `[data-ds-color='${name}']`;
const materialSelector = (name: string) => `[data-ds-material='${name}']`;

/** Throws if the theme does not add up. */
function checkTheme({ colors, roles }: ColorTheme): void {
  for (const name of Object.keys(colors)) {
    if (!/^[a-z][a-z\d-]*$/.test(name)) throw new Error(`Not a valid colour name: ${name}`);
    if ((roleNames as readonly string[]).includes(name)) {
      throw new Error(`"${name}" is a role. Give the colour another name and set roles.${name}.`);
    }
  }
  for (const role of Object.keys(roles)) {
    if (!(roleNames as readonly string[]).includes(role)) {
      throw new Error(`"${role}" is not a role. Roles are ${roleNames.join(', ')}.`);
    }
  }
  for (const role of roleNames) {
    if (!Object.hasOwn(colors, roles[role])) {
      throw new Error(`Role "${role}" uses "${roles[role]}", which is not one of the colours.`);
    }
  }
}

/** Roles with a button of their own (button.css). Where it hardly differs from the surface, it gets a strong line. */
const BUTTON_ROLES = ['primary', 'critical'] as const;

/** Up to this distance in CIELUV a button and the surface around it look like the same colour. */
const NEAR = 15;

/** How far apart two colours look, 0 for the same colour. */
function distance(a: string, b: string): number {
  const [p, q] = [toLch(a), toLch(b)];
  const angle = ((p.h - q.h) * Math.PI) / 180;
  return Math.hypot(p.l - q.l, Math.sqrt(p.c ** 2 + q.c ** 2 - 2 * p.c * q.c * Math.cos(angle)));
}

const themeSuffix = { light: '', dark: '-dark' } as const;
const themeNames = ['light', 'dark'] as const;

/** One switch per role, material and theme, e.g. `--ds-near-primary-inverted-dark` */
const nearSwitch = (role: string, surface: string, theme: 'light' | 'dark') =>
  `--ds-near-${role}-${surface}${themeSuffix[theme]}`;

const nearSwitches = BUTTON_ROLES.flatMap((role) =>
  (Object.keys(surfaces) as SurfaceName[]).flatMap((surface) =>
    themeNames.map((theme) => ({ role, surface, theme, name: nearSwitch(role, surface, theme) })),
  ),
);

/** For every colour and role: the switches that are on, as a button hardly differs from the surface. */
function nearOf({ colors, roles }: ColorTheme): Map<string, Set<string>> {
  const scales = new Map(Object.entries(colors).map(([name, input]) => [name, colorScale(input)]));
  const near = new Map(
    [...scales].map(([name, { steps, origin, vibrant }]) => {
      const on = nearSwitches.filter(({ role, surface, theme }) => {
        const ref: ColorRef = surfaces[surface].bg[theme === 'light' ? 0 : 1]!;
        const bg =
          typeof ref === 'number'
            ? steps[ref]!
            : ref === 'vibrant'
              ? vibrant.base
              : origin[theme].base;
        return distance(scales.get(roles[role])!.origin[theme].base, bg) <= NEAR;
      });
      return [name, new Set(on.map(({ name }) => name))];
    }),
  );
  for (const role of roleNames) near.set(role, near.get(roles[role])!);
  return near;
}

/**
 * Sets the switches that differ from `before`. Without specificity, so those of a product, which
 * come later, win.
 */
function nearRules(theme: ColorTheme, before?: ColorTheme): string[] {
  const old = before && nearOf(before);
  const groups = new Map<string, string[]>();
  for (const [name, on] of nearOf(theme)) {
    const lines = nearSwitches
      .filter((s) => on.has(s.name) !== (old?.get(name)?.has(s.name) ?? false))
      .map((s) => `  ${s.name}: ${on.has(s.name) ? '* 0' : ''};`)
      .join('\n');
    if (lines) groups.set(lines, [...(groups.get(lines) ?? []), name]);
  }
  return [...groups].map(([lines, names]) => {
    const root = names.includes('neutral') ? [':root:not([data-ds-color])'] : [];
    return `:where(${[...root, ...names.map(colorSelector)].join(', ')}) {\n${lines}\n}`;
  });
}

/** One rule per colour, for the colour and the roles that use it. */
function colorRules({ colors, roles }: ColorTheme, names = Object.keys(colors)): string {
  return names
    .map((name) => {
      const { steps, origin, vibrant, edge } = colorScale(colors[name]!);
      const own = roleNames.filter((role) => roles[role] === name);
      // Without specificity, so data-ds-color on <html> wins wherever the rule is
      const root = own.includes('neutral') ? [':where(:root)'] : [];
      const declarations = [
        ...steps.map((hex, step) => `--ds-color-${step}: ${hex};`),
        ...(['light', 'dark'] as const).flatMap((theme) => {
          const suffix = theme === 'dark' ? '-dark' : '';
          const { base, hover, hover2, on, onLine, inverse } = origin[theme];
          return [
            `--ds-color-origin${suffix}: ${base};`,
            `--ds-color-origin-hover${suffix}: ${hover};`,
            `--ds-color-origin-hover-2${suffix}: ${hover2};`,
            `--ds-color-on-origin${suffix}: ${on};`,
            `--ds-color-on-origin-line${suffix}: ${onLine};`,
            `--ds-color-inverse${suffix}: ${inverse};`,
            `--ds-color-edge${suffix}: ${edge[theme]};`,
          ];
        }),
        `--ds-color-vibrant: ${vibrant.base};`,
        `--ds-color-vibrant-hover: ${vibrant.hover};`,
        `--ds-color-vibrant-hover-2: ${vibrant.hover2};`,
      ];
      const selectors = [...root, ...[name, ...own].map(colorSelector)];
      const rule = (names: string[], lines: string[]) =>
        `${names.join(',\n')} {\n${lines.map((line) => `  ${line}`).join('\n')}\n}`;
      // Errors keep their colour in every area, so these steps are there without an attribute
      const errors = [3, 6, 8].map((step) => `--ds-critical-${step}: ${steps[step]};`);
      return [
        rule(selectors, declarations),
        ...(own.includes('critical') ? [rule([':where(:root)'], errors)] : []),
      ].join('\n\n');
    })
    .join('\n\n');
}

/** What a product writes: only what differs from the design system. */
export type ProductColors = {
  /** New colours, or another value for one of the design system */
  colors?: Record<string, ColorInput> | undefined;
  /** Another colour for a role */
  roles?: { [Role in ColorRole]?: string | undefined } | undefined;
};

/** The colours of the design system with the changes of a product. */
export function productTheme({ colors = {}, roles = {} }: ProductColors): ColorTheme {
  const set = Object.entries(roles).filter(([, name]) => name !== undefined);
  const theme: ColorTheme = {
    colors: { ...defaultTheme.colors, ...colors },
    roles: { ...defaultTheme.roles, ...Object.fromEntries(set) },
  };
  checkTheme(theme);
  return theme;
}

/** CSS for a product, loaded after the design system: its colours and the roles it changes. */
export function productCss(product: ProductColors): string {
  const theme = productTheme(product);
  const names = Object.keys(theme.colors).filter(
    (name) =>
      Object.hasOwn(product.colors ?? {}, name) ||
      // The colour a role gets, and the one it had before
      roleNames.some(
        (role) =>
          theme.roles[role] !== defaultTheme.roles[role] &&
          [theme.roles[role], defaultTheme.roles[role]].includes(name),
      ),
  );
  const rules = [colorRules(theme, names), ...nearRules(theme, defaultTheme)].filter(Boolean);
  return `/* Generated by ds-colors. Do not edit, change the colour file instead. */\n${rules.join('\n\n')}\n`;
}

/** The content of styles/tokens/color.css for a theme. Throws if the theme does not add up. */
export function themeCss(theme: ColorTheme): string {
  checkTheme(theme);

  return `/*
 * Colour steps, roles and materials (docs/colors.md).
 * Generated from src/colors.ts by \`npm run colors\`. Do not edit.
 */

/* Colours: steps 0 (dark) to 14 (light), and the colour itself */
${colorRules(theme)}

/*
 * Where a primary or destructive Button hardly differs from the surface around it. One switch per
 * role, material and theme: empty, or "* 0" to take away the see-through line (button.css).
 * "* 0" and not "- 100%", which minifiers break by removing the space.
 */
:where(:root, [data-ds-color]) {
${nearSwitches.map(({ name }) => `  ${name}: ;`).join('\n')}
}

${nearRules(theme).join('\n\n')}

/* Materials: switches only, so a change of colour further down keeps the material */
${surfaceNames
  .map(
    (name, index) =>
      `${index === 0 ? ':root, ' : ''}${materialSelector(name)} { ${switches('on', surfaceNames, name)} ${switches('over', ['none', ...overlayNames], 'none')} }`,
  )
  .join('\n\n')}

${overlayNames.map((name) => `${materialSelector(name)} { ${switches('over', ['none', ...overlayNames], name)} }`).join('\n\n')}

/* Text on the colour itself belongs to the surface. Overlays keep it, also with another colour. */
:root, ${surfaceNames.map(materialSelector).join(', ')}, [data-ds-color]:where(:not([data-ds-material])) {
  --ds-surface-origin: var(--ds-color-origin);
  --ds-surface-origin-dark: var(--ds-color-origin-dark);
  --ds-surface-on: var(--ds-color-on-origin);
  --ds-surface-on-dark: var(--ds-color-on-origin-dark);
  --ds-surface-on-line: var(--ds-color-on-origin-line);
  --ds-surface-on-line-dark: var(--ds-color-on-origin-line-dark);
  --ds-surface-inverse: var(--ds-color-inverse);
  --ds-surface-inverse-dark: var(--ds-color-inverse-dark);
}

/*
 * What a Button or Chip has to know about the surface around it. They are left out, as they can be
 * a surface themselves.
 * --ds-around-*: the switch from above for the material that applies here.
 */
${[
  ':root',
  '.light',
  '.dark',
  ...surfaceNames.map(materialSelector),
  '[data-ds-color]:where(:not([data-ds-material]))',
]
  .map((selector) =>
    selector === ':root' ? selector : `${selector}:where(:not(.ds-button, .ds-chip))`,
  )
  .join(', ')} {
${BUTTON_ROLES.flatMap((role) =>
  themeNames.map(
    (theme) =>
      `  --ds-around-${role}${themeSuffix[theme]}: ${surfaceNames.map((surface) => `var(--ds-on-${surface}, var(${nearSwitch(role, surface, theme)}))`).join(' ')};`,
  ),
).join('\n')}
  --ds-focus-color: ${bySurface('text')};
  --ds-focus-outline: var(--ds-focus-ring-width) solid var(--ds-focus-color);
}

/*
 * What components and products use. Worked out again wherever colour, material or theme change.
 * .light and .dark are needed where a build tool replaces light-dark() for older browsers.
 */
:root, .light, .dark, [data-ds-color], [data-ds-material] {
  --ds-color-text: ${bySurface('text')};
  --ds-color-text-soft: ${bySurface('textSoft')};
  --ds-color-text-soft-hover: ${bySurface('textSoftHover')};
  --ds-color-on-text-soft: ${bySurface('onTextSoft')};
  --ds-color-strong: ${bySurface('strong')};
  --ds-color-strong-hover: ${bySurface('strongHover')};
  --ds-color-on-strong: ${bySurface('onStrong')};
  --ds-color-raised: ${bySurface('raised')};
  --ds-color-raised-hover: ${bySurface('raisedHover')};
  --ds-color-on-raised: ${bySurface('onRaised')};
  --ds-color-icon: ${bySurface('icon')};
  --ds-color-critical: ${bySurface('critical')};
  --ds-color-strong-line: ${bySurface('strongLine')};
  --ds-color-opaque: ${bySurface('opaque')};
  --ds-surface-tint: ${bySurface('tint')};
  --ds-surface-line: ${bySurface('line')};
  --ds-color-bg: ${byLayer(bySurface('bg'), (name) => fade('var(--ds-surface-tint)', overlays[name].opacity))};
  --ds-color-bg-hover: ${byLayer(bySurface('bgHover'), (name) => fade('var(--ds-surface-tint)', overlays[name].hoverOpacity))};
  --ds-color-line: ${byLayer('var(--ds-surface-line)', (name) => (overlays[name].line ? 'var(--ds-surface-line)' : 'transparent'))};
}
`;
}
