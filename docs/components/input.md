# Input

## Purpose

Single-line text entry (native `<input>`).

## Props

| Prop        | Type      | Default | Notes                                                 |
| ----------- | --------- | ------- | ----------------------------------------------------- |
| `invalid`   | `boolean` | `false` | Sets `aria-invalid="true"` and the destructive border |
| `className` | `string`  |         | Merged with `ds-input`                                |

All other `<input>` props and `ref` are passed through.

Usage tokens on `.ds-input`: `--ds-input-height`, `--ds-input-border-color`.

## Accent interface

None.

## Accessibility

- Give every input a visible [Label](label.md) (`htmlFor`/`id`) or an `aria-label`.
- For an error message, put it in a [Field](field.md), which connects both. With `invalid` alone, connect the
  text with `aria-describedby`; colour is not the only cue.
- Font size is `1rem`, so iOS does not zoom into the field.

## Example

```tsx
import { Input } from '@leape/design-system/ui/input';
import { Label } from '@leape/design-system/ui/label';

<Label htmlFor="name">Name</Label>
<Input id="name" />
```
