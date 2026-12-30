# Tooltip

## Purpose

Short description of a control, shown on hover and keyboard focus (Radix Tooltip). Modelled on the
DB UX Design System tooltip (placement, delay), without the arrow.

Use it for supplementary text only. A tooltip does not open on touch, so nothing essential may live
only in a tooltip. For content the user opens on purpose (also on touch), use a toggletip or popover
instead.

## Parts

| Part             | Element               | Class                |
| ---------------- | --------------------- | -------------------- |
| `Tooltip`        | none (provider, root) |                      |
| `TooltipTrigger` | `button` or `asChild` | `ds-tooltip-trigger` |
| `TooltipContent` | `div` in a portal     | `ds-tooltip`         |

## Props

| Prop                                    | Type                                     | Default    | Notes                                                       |
| --------------------------------------- | ---------------------------------------- | ---------- | ----------------------------------------------------------- |
| `delay`                                 | `'none' \| 'fast' \| 'slow'`             | `'none'`   | `Tooltip`: wait before opening on hover (0, 300, 500 ms)    |
| `open` / `defaultOpen` / `onOpenChange` |                                          |            | `Tooltip`: controlled / uncontrolled                        |
| `asChild`                               | `boolean`                                | `false`    | `TooltipTrigger`: render the child (DS Button, IconButton)  |
| `side`                                  | `'bottom' \| 'top' \| 'left' \| 'right'` | `'bottom'` | `TooltipContent`: flips automatically when there is no room |
| `align`                                 | `'start' \| 'center' \| 'end'`           | `'center'` | `TooltipContent`                                            |
| `sideOffset`                            | `number` (px)                            | `8`        | `TooltipContent`: distance to the trigger                   |
| `collisionPadding`                      | `number` (px)                            | `8`        | `TooltipContent`: minimum distance to the viewport edge     |
| `className`                             | `string`                                 |            | Merged with the part class                                  |

All other props of the Radix part and `ref` are passed through. Each `Tooltip` brings its own Radix
provider, so no app-level setup is needed.

Stacking: `--ds-layer-tooltip` (above modal and toast, so tooltips also work inside a Dialog).

Usage tokens on `.ds-tooltip`: `--ds-tooltip-max-width` (`min(20rem, 100vw - 2rem)`),
`--ds-tooltip-padding-block`, `--ds-tooltip-padding-inline`, `--ds-tooltip-radius`,
`--ds-tooltip-background`, `--ds-tooltip-foreground`, `--ds-tooltip-border-color`,
`--ds-tooltip-shift`.

## Accent interface

None. The surface uses `--popover` / `--popover-foreground` with a `--border` line.

## Accessibility

- The content gets `role="tooltip"` and is linked to the trigger with `aria-describedby` while open.
  It adds a description, never the name: an `IconButton` keeps its required `label`.
- Opens on pointer hover (after `delay`) and immediately on keyboard focus; closes on Escape, on
  pointer leave, on blur and when the page scrolls.
- Moving the pointer from the trigger onto the tooltip keeps it open, so the text can be selected
  and zoomed (WCAG 1.4.13).
- Disabled buttons receive no pointer or focus events. Wrap a disabled control in a focusable
  element, or better, explain the reason next to it.
- Motion: the surface fades in and moves `--ds-tooltip-shift` away from the trigger (no movement at
  `reduced`, no animation at `off`).

## Example

```tsx
import { Link } from '@leape/design-system/icons';
import { Icon } from '@leape/design-system/ui/icon';
import { IconButton } from '@leape/design-system/ui/icon-button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@leape/design-system/ui/tooltip';

<Tooltip delay="fast">
  <TooltipTrigger asChild>
    <IconButton label="Copy link" variant="ghost">
      <Icon as={Link} />
    </IconButton>
  </TooltipTrigger>
  <TooltipContent>Copies the address of this page</TooltipContent>
</Tooltip>;
```
