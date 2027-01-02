# Chip

## Purpose

Small round button, e.g. for tags, filters or quick actions, in any colour.

Only read? [Badge](badge.md). Press? Chip. Both are `outlined` by default. Which material a product uses for what is
its own decision; the two are easier to tell apart if they do not share one there.
See [decision 0003](../decisions/0003-badge-and-chip.md).

- **Selectable:** set `pressed`, `defaultPressed` or `onPressedChange` (Radix Toggle).
- **For an action:** without these props it is a plain button with `onClick`.
- **As a link:** with `asChild` and a single `<a>` inside. It looks the same and cannot be selected.

A chip that cannot be pressed at the moment stays a chip with `disabled`.

## Props

| Prop                         | Type                                    | Default      | Notes                                                                                     |
| ---------------------------- | --------------------------------------- | ------------ | ----------------------------------------------------------------------------------------- |
| `pressed` / `defaultPressed` | `boolean`                               |              | Controlled / uncontrolled state, exposed as `aria-pressed`                                |
| `onPressedChange`            | `(pressed: boolean) => void`            |              |                                                                                           |
| `color`                      | `string`                                |              | Role or colour, e.g. `primary` or `turquoise`. Without it, the colour of the surroundings |
| `material`                   | see [Materials](../colors.md#materials) | `'outlined'` | Surface of the chip                                                                       |
| `check`                      | `boolean`                               | `false`      | Check mark while selected. `origin` always shows it                                       |
| `size`                       | `'xs' \| 'sm' \| 'md'`                  | `'sm'`       | 28, 36 or 44 px high, see [Sizes](../sizes.md)                                            |
| `asChild`                    | `boolean`                               | `false`      | Renders the single child (`<a>`) as the chip, without the props for selecting             |
| `children`                   | `ReactNode`                             |              | Text, optionally with an [Icon](icon.md) before it                                        |
| `className`                  | `string`                                |              | Merged with `ds-chip ds-chip--<size>`                                                     |

All other `<button>` props and `ref` are passed through.

Usage tokens on `.ds-chip`: `--ds-chip-height`, `--ds-chip-padding-inline`, `--ds-chip-font-size`, `--ds-chip-font-weight`,
`--ds-chip-border-width`, `--ds-chip-border-color`, `--ds-chip-background`, `--ds-chip-foreground`,
`--ds-chip-hover-background`, `--ds-chip-hover-foreground`.

## Colours

`color` and `material` set `data-ds-color` and `data-ds-material` on the chip. They change only colours, never size,
spacing or type (checked in `tests/e2e/chip-colors.spec.ts`), and the text can be read in every colour on every surface,
see [Colours](../colors.md). In an area with a colour of its own a chip takes that colour, unless it has another one.

Selected, a chip is filled with `--ds-color-strong`: the colour itself on `filled-1` and `filled-2`, and a light or dark
tone that stands out on the other surfaces.

## Accessibility

- Selectable: `aria-pressed` reflects the state; Space and Enter toggle. For an action there is no `aria-pressed`.
- Selected chips are filled, so the state does not depend on telling two colours apart. `origin` is filled already and
  shows a check mark. In forced colours a selected chip uses the system's highlight.
- Very light colours, such as yellow, hardly stand out from a light page when filled. Set `check` for them, and very dark
  ones on a dark page.
- Several selectable chips that belong together need a name: wrap them in an element with `role="group"` and
  `aria-label` or `aria-labelledby`. If only one of them can be selected, use [RadioGroup](radio-group.md) or
  [SegmentedControl](segmented-control.md) instead.
- `xs` and `sm` have an invisible hit area of 44 px on touch devices. Keep 8 px (`xs`) or 4 px (`sm`) to everything
  else that can be pressed.
- With `asChild` the chip is a link for screen readers and the keyboard. Use it for navigation, and a button for an
  action. A link cannot be `disabled`; leave it out instead.
- The check mark is decorative (`aria-hidden`). It is the named icon `check`; replace it via
  `IconProvider` (see [Icon](icon.md)).

## Example

```tsx
import { Plus } from '@leape/design-system/icons';
import { Chip } from '@leape/design-system/ui/chip';
import { Icon } from '@leape/design-system/ui/icon';

<Chip color="turquoise" pressed={on} onPressedChange={setOn}>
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
