# Switch

## Purpose

Turns a setting on or off immediately (Radix Switch).

## Props

| Prop                         | Type                         | Default | Notes                      |
| ---------------------------- | ---------------------------- | ------- | -------------------------- |
| `checked` / `defaultChecked` | `boolean`                    |         | Controlled / uncontrolled  |
| `onCheckedChange`            | `(checked: boolean) => void` |         |                            |
| `disabled`                   | `boolean`                    | `false` |                            |
| `name`, `value`, `required`  |                              |         | For native form submission |
| `className`                  | `string`                     |         | Merged with `ds-switch`    |

`ref` goes to the switch `<button>`. Parts: `ds-switch` (track), `ds-switch-thumb`.

Usage tokens on `.ds-switch`: `--ds-switch-width`, `--ds-switch-height`, `--ds-switch-padding`,
`--ds-switch-thumb-size`, `--ds-switch-track`.

## Accent interface

None. On uses `--primary`, off uses `--input`.

## Accessibility

- `role="switch"` with `aria-checked`; Space toggles.
- Label it with [Label](label.md) (`htmlFor`/`id`) or `aria-label`.
- The visible track is 24 px high; an invisible hit area extends it to `--ds-control-sm` (44 CSS px on touch devices).
- The thumb slides with the spring curve at motion level `full` and jumps at `reduced`/`off`.

## Example

```tsx
import { Label } from '@leape/design-system/ui/label';
import { Switch } from '@leape/design-system/ui/switch';

<Switch id="reminders" checked={on} onCheckedChange={setOn} />
<Label htmlFor="reminders">Reminders</Label>
```
