# IconButton

## Purpose

A square Button that shows only an icon, e.g. close or add.

## Props

| Prop        | Type                   | Default     | Notes                                                                    |
| ----------- | ---------------------- | ----------- | ------------------------------------------------------------------------ |
| `label`     | `string`               | required    | Accessible name, rendered as `aria-label`                                |
| `variant`   | Button variants        | `'default'` | See [Button](button.md#variants), also for `color` and `material`        |
| `size`      | `'sm' \| 'md' \| 'lg'` | `'md'`      | 36, 44 or 52 px, see [Sizes](../sizes.md)                                |
| `asChild`   | `boolean`              | `false`     | As for Button                                                            |
| `className` | `string`               |             | Merged with `ds-button ds-button--icon ds-button--<size> ds-icon-button` |

All other Button props except `aria-label`, plus `ref`, are passed through.

## Colours

As for [Button](button.md#colours).

## Accessibility

- The name comes only from `label`; an empty label is reported with `console.error` in development.
- Mark the icon itself `aria-hidden="true"`.
- `sm` has an invisible hit area of 44 px on touch devices.

## Example

```tsx
import { IconButton } from '@leape/design-system/ui/icon-button';

<IconButton label="Close" variant="ghost" onClick={close}>
  <CloseIcon aria-hidden="true" />
</IconButton>;
```
