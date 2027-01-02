# Tooltip

## Purpose

Short description of a control, shown on hover and keyboard focus (Radix Tooltip). Modelled on the
DB UX Design System tooltip (placement, delay), without the arrow. Two variants with the same look:

- **React** (`@leape/design-system/ui/tooltip`): Radix positions it in a portal and flips it when
  there is no room.
- **CSS only** (markup with classes, for Astro or plain HTML): the tooltip sits next to its trigger
  on a fixed side; a small script adds Escape. See [CSS only](#css-only).

Use it for supplementary text only. A tooltip does not open on touch, so nothing essential may live
only in a tooltip. For content the user opens on purpose (also on touch), use a [Popover](popover.md)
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

## CSS only

Wrap the trigger and the tooltip in `.ds-tooltip-anchor`. The tooltip opens while the pointer is
over the anchor (after the delay) and at once when the trigger has keyboard focus.

```html
<span class="ds-tooltip-anchor" data-delay="fast">
  <button
    type="button"
    class="ds-button ds-button--icon ds-icon-button"
    data-ds-material="transparent"
    aria-label="Copy link"
    aria-describedby="copy-tip"
  >
    …
  </button>
  <span
    class="ds-tooltip"
    data-ds-color="neutral"
    data-ds-material="filled-1"
    role="tooltip"
    id="copy-tip"
    data-side="top"
    >Copies the address</span
  >
</span>
```

```ts
// Once per page, e.g. in an Astro <script>: Escape closes open tooltips
import { dismissableTooltips } from '@leape/design-system/dom/tooltip';
dismissableTooltips();
```

| Attribute    | On                   | Values                                  | Default  |
| ------------ | -------------------- | --------------------------------------- | -------- |
| `data-delay` | `.ds-tooltip-anchor` | `fast` (300 ms), `slow` (500 ms)        | none (0) |
| `data-side`  | `.ds-tooltip`        | `bottom`, `top`, `left`, `right`        | `bottom` |
| `data-align` | `.ds-tooltip`        | `start`, `end` (for `top` and `bottom`) | centred  |

- The tooltip must be a direct child of the anchor, next to the trigger, not inside it: inside a
  button its text would become part of the button's name.
- Link it with `aria-describedby` on the trigger. If the trigger already contains the same text
  (for example as visually hidden text), set `aria-hidden="true"` on the tooltip instead, so it is
  not read twice.
- The trigger must be focusable. Use a button or link; for a non-interactive element add
  `tabindex="0"` and a focus style.
- There is no collision handling. Near a screen edge choose `data-side` / `data-align` so the
  tooltip stays in view.
- `dismissableTooltips(root?)` listens on the document, covers anchors added later and returns a
  function that removes the listener. Escape sets `data-dismissed` on the open anchors; it is
  removed once the pointer has left the anchor and focus has moved out.

Usage tokens on `.ds-tooltip-anchor`: `--ds-tooltip-offset` (distance to the trigger),
`--ds-tooltip-delay` (set by `data-delay`).

## Colours

Always `neutral` and `filled-1`, whatever area opened it, so its content can be read everywhere. Components inside take
these colours. Markup without React sets `data-ds-color` and `data-ds-material` itself.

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
