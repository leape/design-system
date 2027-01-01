# Button

## Purpose

Triggers an action. For navigation, render a link with `asChild`.

## Props

| Prop        | Type                                                                          | Default     | Notes                                                            |
| ----------- | ----------------------------------------------------------------------------- | ----------- | ---------------------------------------------------------------- |
| `variant`   | `'default' \| 'secondary' \| 'outline' \| 'ghost' \| 'destructive' \| 'link'` | `'default'` | Class `ds-button--<variant>`                                     |
| `size`      | `'sm' \| 'md' \| 'lg' \| 'icon'`                                              | `'md'`      | 36, 44 or 52 px high, see [Sizes](../sizes.md); `icon` is square |
| `asChild`   | `boolean`                                                                     | `false`     | Renders the single child (e.g. `<a>`) with the button style      |
| `type`      | button `type`                                                                 | `'button'`  | Set `type="submit"` explicitly in forms                          |
| `className` | `string`                                                                      |             | Merged with `ds-button`                                          |

All other `<button>` props and `ref` are passed through.

Usage tokens on `.ds-button`: `--ds-button-height`, `--ds-button-padding-inline`, `--ds-button-font-size`,
`--ds-button-icon-size`, `--ds-button-radius`, `--ds-button-background`, `--ds-button-foreground`,
`--ds-button-border-color`, `--ds-button-hover-background`, `--ds-button-hover-foreground`.

## Accent interface

None. Buttons use the semantic colours (`--primary`, `--secondary`, `--destructive`, …).

## Accessibility

- Native `<button>`; keyboard activation with Enter and Space.
- Visible focus ring on `:focus-visible`.
- `disabled` removes the button from the tab order; for a focusable but inactive button use `aria-disabled="true"` (styled the same).
- `sm` has an invisible hit area of 44 px on touch devices.
- Press feedback scales by 2 % only at motion level `full`.

## Example

```tsx
import { Button } from '@leape/design-system/ui/button';

<Button variant="outline" onClick={save}>
  Save
</Button>;
```
