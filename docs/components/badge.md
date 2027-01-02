# Badge

## Purpose

Short static label: a status, a category or a numbered step.

Only read? Badge. Press? [Chip](chip.md). Both come in the same three looks. Which one a product uses for what is
its own decision; the two are easier to tell apart if they do not share a look there.
See [decision 0003](../decisions/0003-badge-and-chip.md).

## Props

| Prop             | Type                             | Default  | Notes                                                                     |
| ---------------- | -------------------------------- | -------- | ------------------------------------------------------------------------- |
| `children`       | `ReactNode`                      |          | Text, optionally with an [Icon](icon.md) before it                        |
| `number`         | `number \| string`               |          | In a circle at the start. Without `children` the badge is only the circle |
| `appearance`     | `'outline' \| 'soft' \| 'solid'` | `'soft'` | Border, tinted surface or filled with the accent                          |
| `size`           | `'xs' \| 'sm' \| 'md'`           | `'xs'`   | 28, 36 or 44 px high, see [Sizes](../sizes.md)                            |
| `tone`           | `string` (HSL channels)          |          | Sets `--ds-tone`. Without it the badge is grey, or black and white        |
| `toneForeground` | `string` (HSL channels)          |          | Sets `--ds-tone-foreground` (text on the accent surface)                  |
| `className`      | `string`                         |          | Merged with `ds-badge ds-badge--<appearance> ds-badge--<size>`            |

All other `<span>` props and `ref` are passed through.

Parts: `ds-badge-number`, `ds-badge-text`. Usage tokens on `.ds-badge`: `--ds-badge-height`,
`--ds-badge-padding-inline`, `--ds-badge-font-size`, `--ds-badge-border-color`, `--ds-badge-background`, `--ds-badge-foreground`,
`--ds-badge-number-background`, `--ds-badge-number-foreground`.

## CSS only

```html
<span class="ds-badge ds-badge--soft ds-badge--xs">
  <span class="ds-badge-number">1</span>
  <span class="ds-badge-text">Discovery</span>
</span>
```

## Accent interface

Yes: `--ds-tone` and `--ds-tone-foreground`, per badge with the props or for a whole
subtree with a product class, as described for [Chip](chip.md#accent-interface).

### Contrast of `soft`

`soft` writes the text in the accent on a 12 % tint of it, so the text has less contrast than the accent itself. To
reach 4.5:1 on the page background, the accent needs this contrast with `--background`. Choosing it is the product's
job:

| Theme | Accent to `--background` |
| ----- | ------------------------ |
| light | at least 5.6:1           |
| dark  | at least 5.1:1           |

The tint is transparent. On a coloured surface, for example a tinted section, the colour below shows through and the
contrast drops further. There, give the badge an opaque and lighter tint:

```css
.my-section .ds-badge {
  --ds-badge-background: color-mix(in srgb, hsl(var(--ds-tone)) 8%, hsl(var(--background)));
}
```

Set it on the badge, not on the section, as `.ds-badge` declares the token itself. It follows light and dark, and
the accent then needs 5.2:1 (light) or 4.8:1 (dark). Check the contrast with your own colours.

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
<Badge tone="222 62% 36%" number={1}>Discovery</Badge>
```
