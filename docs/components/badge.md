# Badge

## Purpose

Short static label: a status, a category or a numbered step.

Only read? Badge. Press? [Chip](chip.md). Both are `outlined` by default. Which material a product uses for what is
its own decision; the two are easier to tell apart if they do not share one there.
See [decision 0003](../decisions/0003-badge-and-chip.md).

## Props

| Prop        | Type                                    | Default      | Notes                                                                                     |
| ----------- | --------------------------------------- | ------------ | ----------------------------------------------------------------------------------------- |
| `children`  | `ReactNode`                             |              | Text, optionally with an [Icon](icon.md) before it                                        |
| `number`    | `number \| string`                      |              | In a circle at the start. Without `children` the badge is only the circle                 |
| `color`     | `string`                                |              | Role or colour, e.g. `primary` or `turquoise`. Without it, the colour of the surroundings |
| `material`  | see [Materials](../colors.md#materials) | `'outlined'` | Surface of the badge                                                                      |
| `size`      | `'xs' \| 'sm' \| 'md'`                  | `'xs'`       | 28, 36 or 44 px high, see [Sizes](../sizes.md)                                            |
| `className` | `string`                                |              | Merged with `ds-badge ds-badge--<size>`                                                   |

All other `<span>` props and `ref` are passed through.

Parts: `ds-badge-number`, `ds-badge-text`. Usage tokens on `.ds-badge`: `--ds-badge-height`,
`--ds-badge-padding-inline`, `--ds-badge-font-size`, `--ds-badge-border-color`, `--ds-badge-background`, `--ds-badge-foreground`,
`--ds-badge-number-background`, `--ds-badge-number-foreground`.

## CSS only

```html
<span class="ds-badge ds-badge--xs" data-ds-color="primary" data-ds-material="outlined">
  <span class="ds-badge-number">1</span>
  <span class="ds-badge-text">Discovery</span>
</span>
```

Always set `data-ds-material`, `data-ds-color` only if needed.

## Colours

`color` and `material` set `data-ds-color` and `data-ds-material` on the badge. They change only colours, and the contrast
is right for every colour on every surface, see [Colours](../colors.md). In an area with a colour of its own a badge takes
that colour, unless it has another one. The number has the strongest tone of the colour, and with `semi-transparent` the
text has it too.

## Accessibility

- A badge is plain text without a role. Say in words what it means; colour alone is not enough.
- A number on its own needs context, e.g. a heading next to it. If it only repeats the order of a list, hide
  it with `aria-hidden="true"`.
- A badge that changes while the page is open is not announced. Use [Toast](toast.md) or a `role="status"` element
  for that.

## Example

```tsx
import { Badge } from '@leape/design-system/ui/badge';

<Badge>Draft</Badge>
<Badge color="primary" number={1}>Discovery</Badge>
<Badge color="success" material="semi-transparent">Done</Badge>
```
