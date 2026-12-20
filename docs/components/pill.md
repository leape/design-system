# Pill

## Purpose

Toggle chip, e.g. for tags or filters, that can carry a product colour (Radix Toggle).

## Props

| Prop                         | Type                         | Default     | Notes                                                                         |
| ---------------------------- | ---------------------------- | ----------- | ----------------------------------------------------------------------------- |
| `pressed` / `defaultPressed` | `boolean`                    |             | Controlled / uncontrolled state, exposed as `aria-pressed`                    |
| `onPressedChange`            | `(pressed: boolean) => void` |             |                                                                               |
| `appearance`                 | `'outline' \| 'filled'`      | `'outline'` | `outline`: border in the accent, filled when pressed. `filled`: always filled |
| `size`                       | `'sm' \| 'md'`               | `'md'`      | Heights `--ds-control-sm` / `--ds-control-md`                                 |
| `tone`                       | `string` (HSL channels)      |             | Sets `--ds-tone` on the element, e.g. `"200 80% 30%"`                         |
| `toneForeground`             | `string` (HSL channels)      |             | Sets `--ds-tone-foreground` (text on the accent surface)                      |
| `className`                  | `string`                     |             | Merged with `ds-pill ds-pill--<appearance> ds-pill--<size>`                   |

All other `<button>` props and `ref` are passed through.

Usage tokens on `.ds-pill`: `--ds-pill-height`, `--ds-pill-padding-inline`, `--ds-pill-font-size`,
`--ds-pill-border-width`, `--ds-pill-border-color`, `--ds-pill-background`, `--ds-pill-foreground`,
`--ds-pill-hover-background`.

## Accent interface

Yes. The accent is `--ds-tone` (surface/border) and `--ds-tone-foreground` (text on the surface),
both HSL channels. Defaults are neutral (`--foreground` / `--background`). Set them

- per component with the `tone` / `toneForeground` props (they set only these two variables), or
- for a whole subtree with a product class, e.g. `.mood { --ds-tone: 262 48% 42%; --ds-tone-foreground: 0 0% 100%; }`.

The accent changes only border, background and text colour; size, spacing and typography stay the same
(Property 2, checked in `tests/e2e/accent.spec.ts`). Choosing a `toneForeground` with enough contrast is the
product's job.

The neutral defaults are declared on `:root`, `.light` and `.dark`. A `.light` or `.dark` subtree
inside a tone scope therefore resets the accent to neutral; put the tone class on the themed element
or inside it (e.g. `<div class="dark mood">`).

## Accessibility

- `aria-pressed` reflects the state; Space and Enter toggle.
- Selection is never shown by colour alone: `outline` becomes filled when pressed; `filled` shows a check
  mark and a heavier weight when pressed (Requirement 6.3).
- The check mark is decorative (`aria-hidden`). It is the named icon `check`; replace it via
  `IconProvider` (see [Icon](icon.md)).

## Example

```tsx
import { Pill } from '@leape/design-system/ui/pill';

<Pill tone="196 80% 28%" toneForeground="0 0% 100%" pressed={on} onPressedChange={setOn}>
  Food
</Pill>;
```
