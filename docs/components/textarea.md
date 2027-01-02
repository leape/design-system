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

## Colours

Takes the colour and material of the area it is in and can be read on every surface. There is no `color` of its own. Errors
use the role `critical`; on `origin` they have the text colour, so always give the reason as text.

## Accessibility

- Label it with [Label](label.md) or `aria-label`.
- For an error message, put it in a [Field](field.md), which connects both. With `invalid` alone, connect the
  text with `aria-describedby`; colour is not the only cue.

## Example

```tsx
import { Textarea } from '@leape/design-system/ui/textarea';

<Textarea aria-label="Note" placeholder="How was your day?" />;
```
