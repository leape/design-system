# Textarea

## Purpose

Multi-line text entry (native `<textarea>`). Grows with its content where the browser supports
`field-sizing: content`; otherwise it can be resized vertically.

## Props

| Prop        | Type      | Default | Notes                                                 |
| ----------- | --------- | ------- | ----------------------------------------------------- |
| `invalid`   | `boolean` | `false` | Sets `aria-invalid="true"` and the destructive border |
| `className` | `string`  |         | Merged with `ds-textarea`                             |

All other `<textarea>` props and `ref` are passed through.

Usage tokens on `.ds-textarea`: `--ds-textarea-min-height`, `--ds-textarea-border-color`.

## Accent interface

None.

## Accessibility

- Label it with [Label](label.md) or `aria-label`.
- With `invalid`, connect the error text with `aria-describedby`.

## Example

```tsx
import { Textarea } from '@leape/design-system/ui/textarea';

<Textarea aria-label="Note" placeholder="How was your day?" />;
```
