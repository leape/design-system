# Popover

## Purpose

Small surface next to its trigger, opened on click or tap (Radix Popover): extra information
(toggletip) or a few controls. The page behind stays usable.

- Short description on hover and focus: [Tooltip](tooltip.md). It does not open on touch.
- Content that needs full attention or a decision: [Dialog](dialog.md) or [Sheet](sheet.md).

## Parts

| Part             | Element               | Class                |
| ---------------- | --------------------- | -------------------- |
| `Popover`        | none (root)           |                      |
| `PopoverTrigger` | `button` or `asChild` | `ds-popover-trigger` |
| `PopoverAnchor`  | `div` or `asChild`    |                      |
| `PopoverContent` | `div` in a portal     | `ds-popover`         |
| `PopoverClose`   | `button` or `asChild` | `ds-popover-close`   |

`PopoverAnchor` is optional and positions the popover at another element than the trigger.

## Props

| Prop                                    | Type                                     | Default    | Notes                                                                                  |
| --------------------------------------- | ---------------------------------------- | ---------- | -------------------------------------------------------------------------------------- |
| `open` / `defaultOpen` / `onOpenChange` |                                          |            | `Popover`: controlled / uncontrolled                                                   |
| `asChild`                               | `boolean`                                | `false`    | `PopoverTrigger`, `PopoverClose`, `PopoverAnchor`: render the child                    |
| `aria-label` / `aria-labelledby`        | `string`                                 |            | `PopoverContent`: accessible name, one is required; reported in development if missing |
| `side`                                  | `'bottom' \| 'top' \| 'left' \| 'right'` | `'bottom'` | `PopoverContent`: flips automatically when there is no room                            |
| `align`                                 | `'start' \| 'center' \| 'end'`           | `'center'` | `PopoverContent`                                                                       |
| `sideOffset`                            | `number` (px)                            | `8`        | `PopoverContent`: distance to the trigger                                              |
| `collisionPadding`                      | `number` (px)                            | `8`        | `PopoverContent`: minimum distance to the viewport edge                                |
| `className`                             | `string`                                 |            | Merged with the part class                                                             |

All other props of the Radix part and `ref` are passed through. Radix' `modal` is not offered: its
scroll lock injects a `<style>` element, which a strict CSP blocks.

Stacking: `--ds-layer-popover`, the same level as modal layers. The layer opened last is on top, so a
popover also works inside a Dialog or Sheet.

Shadow: `--ds-shadow-popover`, dark in both themes.

Usage tokens on `.ds-popover`: `--ds-popover-max-width` (20rem, at most the free space),
`--ds-popover-padding`, `--ds-popover-radius`, `--ds-popover-background`, `--ds-popover-foreground`,
`--ds-popover-border-color`, `--ds-popover-shift`.

## Accent interface

None. The surface uses `--popover` / `--popover-foreground` with a `--border` line.

## Accessibility

- The content has `role="dialog"`; the trigger carries `aria-expanded`, `aria-haspopup` and
  `aria-controls`.
- Opening moves focus to the first focusable element inside, or to the surface itself if there is
  none, so screen readers read a toggletip's text. Closing returns focus to the trigger.
- Escape, a click outside and moving focus out close it. Inside a Dialog, Escape closes only the
  popover.
- Content taller than the free space scrolls inside the popover.
- Motion: the surface fades in and moves `--ds-popover-shift` away from the trigger (no movement at
  `reduced`, no animation at `off`).

## Example

```tsx
import { Info } from '@leape/design-system/icons';
import { Icon } from '@leape/design-system/ui/icon';
import { IconButton } from '@leape/design-system/ui/icon-button';
import { Popover, PopoverContent, PopoverTrigger } from '@leape/design-system/ui/popover';

<Popover>
  <PopoverTrigger asChild>
    <IconButton label="About this figure" variant="ghost">
      <Icon as={Info} />
    </IconButton>
  </PopoverTrigger>
  <PopoverContent aria-label="About this figure">Estimated from twelve interviews.</PopoverContent>
</Popover>;
```
