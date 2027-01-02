# Button

## Purpose

Triggers an action. For navigation, render a link with `asChild`.

## Variants

| Variant       | Use                                      | Material      | Colour       | `color` | `material` |
| ------------- | ---------------------------------------- | ------------- | ------------ | ------- | ---------- |
| `default`     | Most actions                             | `outlined`    | surroundings | yes     | yes        |
| `filled`      | Needs a bit more weight                  | filled        | surroundings | yes     | no         |
| `primary`     | The main action, once per view           | `origin`      | `primary`    | no      | no         |
| `destructive` | Deletes something                        | `origin`      | `critical`   | no      | no         |
| `ghost`       | Steps back, e.g. in toolbars             | `transparent` | surroundings | yes     | no         |
| `link`        | Looks like a link, still sizes as button | none          | surroundings | yes     | no         |

`primary` and `destructive` stand for a role, so they look the same everywhere. Which colour a role has is set once in the
theme, see [Own colours](../colors.md#own-colours). TypeScript rejects `color` and `material` on them.

## Props

| Prop        | Type                                    | Default      | Notes                                                            |
| ----------- | --------------------------------------- | ------------ | ---------------------------------------------------------------- |
| `variant`   | see [Variants](#variants)               | `'default'`  | Class `ds-button--<variant>`                                     |
| `color`     | `string`                                |              | Role or colour, e.g. `turquoise`, for variants without a role    |
| `material`  | see [Materials](../colors.md#materials) | `'outlined'` | Only for `default`                                               |
| `size`      | `'sm' \| 'md' \| 'lg' \| 'icon'`        | `'md'`       | 36, 44 or 52 px high, see [Sizes](../sizes.md); `icon` is square |
| `asChild`   | `boolean`                               | `false`      | Renders the single child (e.g. `<a>`) with the button style      |
| `type`      | button `type`                           | `'button'`   | Set `type="submit"` explicitly in forms                          |
| `className` | `string`                                |              | Merged with `ds-button`                                          |

All other `<button>` props and `ref` are passed through.

Usage tokens on `.ds-button`: `--ds-button-height`, `--ds-button-padding-inline`, `--ds-button-font-size`,
`--ds-button-icon-size`, `--ds-button-radius`, `--ds-button-background`, `--ds-button-foreground`,
`--ds-button-border-color`, `--ds-button-hover-background`, `--ds-button-hover-foreground`.

## CSS only

The attributes decide the colours, the classes the rest:

```html
<a class="ds-button ds-button--md" data-ds-material="outlined" href="/work">Work</a>
<a
  class="ds-button ds-button--primary ds-button--md"
  data-ds-color="primary"
  data-ds-material="origin"
  href="/start"
>
  Start
</a>
```

`filled` is `outlined` too, `ghost` has `data-ds-material="transparent"`. `destructive` has
`data-ds-color="critical"` and `data-ds-material="origin"`.

## Colours

The text can be read in every colour on every surface, see [Colours](../colors.md). `filled` is always one step away from
the surface around it (`--ds-color-raised`). `primary` and `destructive`
have the material `origin` and keep their colour on every surface. Where the surface looks nearly the same, for example black on
`inverted`, the button is recognised by its text and its line, which is as strong as the text there.

## Accessibility

- Native `<button>`; keyboard activation with Enter and Space.
- Visible focus ring on `:focus-visible`.
- `disabled` removes the button from the tab order; for a focusable but inactive button use `aria-disabled="true"` (styled the same).
- `sm` has an invisible hit area of 44 px on touch devices.
- Press feedback scales by 2 % only at motion level `full`.

## Example

```tsx
import { Button } from '@leape/design-system/ui/button';

<Button onClick={cancel}>Cancel</Button>
<Button variant="primary" onClick={save}>
  Save
</Button>
```
