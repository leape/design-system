# Chip

## Purpose

Small round button, e.g. for tags, filters or quick actions, that can carry a product colour.

Only read? [Badge](badge.md). Press? Chip. Both come in the same three looks. Which one a product uses for what is
its own decision; the two are easier to tell apart if they do not share a look there.
See [decision 0003](../decisions/0003-badge-and-chip.md).

- **Selectable:** set `pressed`, `defaultPressed` or `onPressedChange` (Radix Toggle).
- **For an action:** without these props it is a plain button with `onClick`.
- **As a link:** with `asChild` and a single `<a>` inside. It looks the same and cannot be selected.

A chip that cannot be pressed at the moment stays a chip with `disabled`.

## Props

| Prop                         | Type                             | Default     | Notes                                                                         |
| ---------------------------- | -------------------------------- | ----------- | ----------------------------------------------------------------------------- |
| `pressed` / `defaultPressed` | `boolean`                        |             | Controlled / uncontrolled state, exposed as `aria-pressed`                    |
| `onPressedChange`            | `(pressed: boolean) => void`     |             |                                                                               |
| `appearance`                 | `'outline' \| 'soft' \| 'solid'` | `'outline'` | Border, tinted surface or filled with the accent                              |
| `check`                      | `boolean`                        | `false`     | Check mark while selected. `solid` always shows it                            |
| `size`                       | `'xs' \| 'sm' \| 'md'`           | `'sm'`      | 28, 36 or 44 px high, see [Sizes](../sizes.md)                                |
| `tone`                       | `string` (HSL channels)          |             | Sets `--ds-tone` on the element, e.g. `"200 80% 30%"`                         |
| `toneForeground`             | `string` (HSL channels)          |             | Sets `--ds-tone-foreground` (text on the accent surface)                      |
| `asChild`                    | `boolean`                        | `false`     | Renders the single child (`<a>`) as the chip, without the props for selecting |
| `children`                   | `ReactNode`                      |             | Text, optionally with an [Icon](icon.md) before it                            |
| `className`                  | `string`                         |             | Merged with `ds-chip ds-chip--<appearance> ds-chip--<size>`                   |

All other `<button>` props and `ref` are passed through.

Usage tokens on `.ds-chip`: `--ds-chip-height`, `--ds-chip-padding-inline`, `--ds-chip-font-size`, `--ds-chip-font-weight`,
`--ds-chip-border-width`, `--ds-chip-border-color`, `--ds-chip-background`, `--ds-chip-foreground`,
`--ds-chip-hover-background`.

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

- Selectable: `aria-pressed` reflects the state; Space and Enter toggle. For an action there is no `aria-pressed`.
- Selection is never shown by colour alone: `outline` and `soft` become filled; `solid` shows a check
  mark and a heavier weight (Requirement 6.3). In forced colours a selected chip uses the system's highlight.
- Several selectable chips that belong together need a name: wrap them in an element with `role="group"` and
  `aria-label` or `aria-labelledby`. If only one of them can be selected, use [RadioGroup](radio-group.md) or
  [SegmentedControl](segmented-control.md) instead.
- `xs` and `sm` have an invisible hit area of 44 px on touch devices. Keep 8 px (`xs`) or 4 px (`sm`) to everything
  else that can be pressed.
- `soft` writes the text in the accent on a tint of it, 12 % and 18 % on hover. For 4.5:1 on hover too, the accent needs
  at least 6.3:1 to `--background` in light and 5.5:1 in dark. That is more than for a [Badge](badge.md#contrast-of-soft).
- On a coloured surface the tint lets the colour below show through. Use the opaque tint described for
  [Badge](badge.md#contrast-of-soft) for `--ds-chip-background`, and the same with 12 % for
  `--ds-chip-hover-background`. The accent then needs 5.6:1 in light and 5.1:1 in dark.
- With `asChild` the chip is a link for screen readers and the keyboard. Use it for navigation, and a button for an
  action. A link cannot be `disabled`; leave it out instead.
- The check mark is decorative (`aria-hidden`). It is the named icon `check`; replace it via
  `IconProvider` (see [Icon](icon.md)).

## Example

```tsx
import { Plus } from '@leape/design-system/icons';
import { Chip } from '@leape/design-system/ui/chip';
import { Icon } from '@leape/design-system/ui/icon';

<Chip tone="196 80% 28%" toneForeground="0 0% 100%" pressed={on} onPressedChange={setOn}>
  Food
</Chip>
<Chip onClick={addEntry}>
  <Icon as={Plus} />
  Add entry
</Chip>
<Chip asChild>
  <a href="/work">All projects</a>
</Chip>
```
