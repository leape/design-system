# VisuallyHidden

## Purpose

Content that screen readers announce but that is not visible (Radix VisuallyHidden). It needs no
stylesheet: Radix applies the hiding styles through the `style` prop, which works under a strict CSP.

## Props

| Prop        | Type     | Default | Notes                            |
| ----------- | -------- | ------- | -------------------------------- |
| `className` | `string` |         | Merged with `ds-visually-hidden` |

All other `<span>` props and `ref` are passed through.

## Colours

None, it is not visible.

## Accessibility

- Use it for text alternatives, e.g. inside an icon-only control or for extra context in a list.
- For an icon-only button, [IconButton](icon-button.md) with `label` is usually simpler.

## Example

```tsx
import { VisuallyHidden } from '@leape/design-system/ui/visually-hidden';

<button type="button">
  <TrashIcon aria-hidden="true" />
  <VisuallyHidden>Delete entry</VisuallyHidden>
</button>;
```
