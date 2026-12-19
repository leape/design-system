# Label

## Purpose

Visible text label for a form control (Radix Label).

## Props

| Prop        | Type     | Default | Notes                  |
| ----------- | -------- | ------- | ---------------------- |
| `htmlFor`   | `string` |         | `id` of the control    |
| `className` | `string` |         | Merged with `ds-label` |

All other `<label>` props and `ref` are passed through.

Usage token on `.ds-label`: `--ds-label-font-size`.

## Accent interface

None.

## Accessibility

- Connect it with `htmlFor`/`id`, or wrap the control.
- Clicking the label focuses or toggles the control.

## Example

```tsx
import { Label } from '@leape/design-system/ui/label';

<Label htmlFor="name">Name</Label>
<Input id="name" />
```
