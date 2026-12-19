# IconButton

## Purpose

A square Button that shows only an icon, e.g. close or add.

## Props

| Prop        | Type            | Default     | Notes                                                  |
| ----------- | --------------- | ----------- | ------------------------------------------------------ |
| `label`     | `string`        | required    | Accessible name, rendered as `aria-label`              |
| `variant`   | Button variants | `'default'` | See [Button](button.md)                                |
| `asChild`   | `boolean`       | `false`     | As for Button                                          |
| `className` | `string`        |             | Merged with `ds-button ds-button--icon ds-icon-button` |

All other Button props except `size` and `aria-label`, plus `ref`, are passed through.

## Accent interface

None.

## Accessibility

- The name comes only from `label`; an empty label is reported with `console.error` in development.
- Mark the icon itself `aria-hidden="true"`.
- Size follows `--ds-control-md` (44 CSS px).

## Example

```tsx
import { IconButton } from '@leape/design-system/ui/icon-button';

<IconButton label="Close" variant="ghost" onClick={close}>
  <CloseIcon aria-hidden="true" />
</IconButton>;
```
