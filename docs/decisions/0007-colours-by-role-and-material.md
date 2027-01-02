# 0007: Colours by role and material

- Status: accepted
- Date: 2027-01-02
- Affects: [Colours](../colors.md), later all components

## Context

There were two scales, gray and red, and one accent a product could set (`--ds-tone`). A product that wanted a whole
area in one colour had to write every token by hand for each area. HSL made this harder: the same HSL lightness is much
lighter in yellow than in blue, so the contrast had to be checked and corrected for every single colour. `soft` Badges
and Chips have the same problem, because they do not know what is behind them.

## Decision

- **Steps:** each colour has 15 steps, calculated from one value. A step is equally light in every colour, so its
  contrast is the same too.
- **One rule for every colour.** No colour is adjusted by hand. Light steps share a limit for how colourful they are, but
  keep at least half of what their hue can show. Without that, yellow, green and turquoise turn grey.
- **Roles:** components use seven meanings, never the name of a colour. A product can point a role at another colour.
- **Materials** say which step is the background, the text, the line and so on. They are independent of the colour.
  Components with a surface have one they start with, usually `outlined`, and `material` changes it. Text and icons have
  only a colour.
- **Two kinds of materials:** surfaces set every colour. Overlays keep the text of the surface and only tint it, so they
  can be read on all of them.
- **Two surface levels,** `filled-1` and `filled-2`.
- **What stands out** (`--ds-color-strong`) depends on the surface: the colour itself on plain surfaces, a light or dark
  tone on coloured ones. Otherwise a selected chip in an area of its own colour could not be told apart.
- **Roles are set only in the theme.** A variant that stands for a role (`primary`, `destructive`) takes neither `color` nor
  `material`, otherwise its meaning could not be relied on. Variants without a role take the colour of the surroundings.
- **`primary` is black and white by default, `accent` is violet.** `primary` marks the main action, `accent` highlights.
  The design system looks neutral until a product sets its own colours, and `primary` still points at a colour of its own
  (`brand`), not at `neutral`. The name is not `secondary`, as that would be a rank between actions.
- **`warning` is yellow, not orange.** As an area, orange is hard to tell from red: on `filled-2` in light both are the same
  pale tone. With red-green colour blindness a yellow area is also further from green. As text, yellow turns olive in light
  and is no better than orange, so text needs an icon either way.
- **Lines follow the background:** the text colour at 16 % on light and 24 % on dark backgrounds, in every theme, colour and
  material. The one stronger line is that of a `primary` or `destructive` Button on a surface that looks nearly the
  same (a distance of up to 15 in CIELUV). The button keeps its colour there, and nothing else would show its shape.
- **Fields have no colour of their own.** They take the area's, and mark what is selected like a selected Chip.
- **Layers above the page** (Dialog, Sheet, Popover, Tooltip, Toast) are `neutral` and `filled-1`. They cover several areas, so
  they belong to none of them.
- **No colours of a single product** in the design system. A product gives its areas colours in its own file.
- The CSS is calculated in advance, not in the browser.
- The attributes have a prefix (`data-ds-color`), as products already use `data-color` for themselves.

The idea of steps with equal contrast and of adaptive materials comes from the
[DB UX Design System](https://github.com/db-ux-design-system). The calculation and the CSS are our own.

## Alternatives

- **Only one hue as a token, steps with `lch()` or `oklch()` in CSS:** less CSS, but the contrast is not exact. At the
  same lightness it varied from 4.3 to 4.6 with `lch()` and from 4.5 to 5.6 with `oklch()`.
- **One rule per colour and material:** grows with every colour. Switches in CSS need only one rule per colour and one
  per material.
- **A third surface level:** not needed so far.

## Consequences

- Products get tested contrast for any colour they enter.
- `light-dark()` and `color-mix()` are needed: Chrome 123, Safari 17.5, Firefox 120 or newer. Build tools may replace
  `light-dark()` for older browsers.
- `--ds-tone`, `tone` and `toneForeground` are gone, and so are the colour tokens with shadcn names (`--background`,
  `--primary` and so on) and the grey and red scales behind them. Two systems side by side would drift apart. The changelog
  lists the replacement of each token.
