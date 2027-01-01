# Icon

## Purpose

Renders an icon with consistent size, stroke and accessibility attributes. The default icon set is
[Lucide](https://lucide.dev/), pinned with the design system and re-exported from
`@leape/design-system/icons`. Products can use any other SVG component and can replace the icons the
design system's own components use.

## Props

| Prop        | Type                   | Default | Notes                                                                   |
| ----------- | ---------------------- | ------- | ----------------------------------------------------------------------- |
| `as`        | icon component         |         | Any component accepting SVG props (Lucide, own SVG, other sets)         |
| `name`      | `IconName`             |         | A named design-system icon, resolved through `IconProvider`             |
| `size`      | `'sm' \| 'md' \| 'lg'` |         | `--ds-icon-sm/md/lg`; without it the container sets the size (else 1em) |
| `label`     | `string`               |         | Accessible name; without it the icon is decorative                      |
| `className` | `string`               |         | Merged with `ds-icon ds-icon--<size>`                                   |

Pass exactly one of `as` or `name`. All other SVG props are passed through.

### Named icons

The design system's components use these names internally:

| Name           | Lucide default | Used by                            |
| -------------- | -------------- | ---------------------------------- |
| `check`        | `Check`        | Pill (`filled`, pressed), Checkbox |
| `minus`        | `Minus`        | Checkbox (indeterminate)           |
| `close`        | `X`            | ToastClose                         |
| `error`        | `CircleAlert`  | Field (error message)              |
| `chevronDown`  | `ChevronDown`  | Select; menus and disclosure       |
| `chevronLeft`  | `ChevronLeft`  | reserved for navigation            |
| `chevronRight` | `ChevronRight` | reserved for navigation            |
| `arrowRight`   | `ArrowRight`   | Link (`icon`, internal)            |
| `arrowUpRight` | `ArrowUpRight` | Link (`icon`, external)            |

### IconProvider

```tsx
import { IconProvider } from '@leape/design-system/ui/icon';

<IconProvider icons={{ close: MyCloseIcon, check: MyCheckIcon }}>
  <App />
</IconProvider>;
```

Names without a replacement keep the Lucide default. Nested providers extend outer ones.
`useIcon(name)` returns the effective component. Replacement components must accept `className`,
`aria-hidden`, `focusable` and further SVG props, like Lucide icons do.

## Tokens

| Token                          | Default            | Where                        |
| ------------------------------ | ------------------ | ---------------------------- |
| `--ds-icon-sm` / `-md` / `-lg` | 1 / 1.25 / 1.5 rem | `styles/tokens/base.css`     |
| `--ds-icon-stroke`             | `1.75`             | `styles/components/icon.css` |

## Accent interface

None. Icons use `currentColor`.

## Accessibility

- Without `label`: `aria-hidden="true"` and `focusable="false"`.
- With `label`: `role="img"` and `aria-label`; an empty label is reported in development.
- Inside an IconButton, leave the icon unlabelled; the button's `label` names it.

## Example

```tsx
import { CalendarDays } from '@leape/design-system/icons';
import { Icon } from '@leape/design-system/ui/icon';

<Icon as={CalendarDays} size="md" label="History" />;
```
