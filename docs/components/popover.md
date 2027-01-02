# Popover

## Purpose

Small surface next to its trigger, opened on click or tap: extra information (toggletip) or a few
controls. The page behind stays usable. With React it uses Radix Popover; for static pages there is
[markup without React](#without-react).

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
| `openOnHover`                           | `boolean`                                | `false`    | `Popover`: also opens while the mouse is over the trigger, see [Hover](#hover)         |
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

## Hover

With `openOnHover` the popover also opens while the mouse is over the trigger. It is an extra for the
mouse, never the only way in:

| Input    | Behaviour                                                                                                           |
| -------- | ------------------------------------------------------------------------------------------------------------------- |
| Mouse    | Opens after 100 ms, closes 200 ms after leaving trigger and surface. A click keeps it open, the next one closes it. |
| Touch    | A tap opens it, the next tap or a tap outside closes it.                                                            |
| Keyboard | Enter or Space opens it. Focus alone does not.                                                                      |

- Opening by hover leaves focus where it is. A click moves it into the surface, like without hover.
- Using the surface (click or focus inside) also keeps it open.
- It does not open by hover while another popover is in use.
- Use it for short information. For a few words that only describe the trigger take
  [Tooltip](tooltip.md).

## Without React

The browser opens, closes and places the popover. This works without any script:

```html
<button
  type="button"
  class="ds-button ds-button--icon ds-icon-button"
  data-ds-material="transparent"
  aria-label="About this figure"
  popovertarget="figure-info"
>
  …
</button>
<div
  class="ds-popover"
  data-ds-color="neutral"
  data-ds-material="filled-1"
  id="figure-info"
  popover
  role="dialog"
  aria-label="About this figure"
  tabindex="-1"
  autofocus
>
  Estimated from twelve interviews.
</div>
```

For hover add `data-popover-hover` to the button and start the helper once per page:

```ts
// e.g. in an Astro <script>
import { hoverPopovers } from '@leape/design-system/dom/popover';
hoverPopovers();
```

| Attribute            | On            | Values                                  | Default  |
| -------------------- | ------------- | --------------------------------------- | -------- |
| `popovertarget`      | button        | `id` of the surface                     |          |
| `data-popover-hover` | button        | none, needs `hoverPopovers()`           | off      |
| `data-side`          | `.ds-popover` | `bottom`, `top`, `left`, `right`        | `bottom` |
| `data-align`         | `.ds-popover` | `start`, `end` (for `top` and `bottom`) | centred  |

- Keep `tabindex="-1" autofocus` on the surface if it only holds text: opening then moves focus to
  it, so screen readers read the text. If it holds controls, put `autofocus` on the first one
  instead.
- Place the surface directly after the button, so the reading order matches what is visible.
- To close it from inside, use a button with `popovertarget` and `popovertargetaction="hide"`.
- Do not set `display` on the surface itself, it would show the closed popover. Put the layout on an
  element inside or use the selector `:popover-open`.
- The surface flips to the other side when there is no room. Unlike the React version it does not
  shrink to the space beside the button, so keep the content short.
- It closes without an exit animation.
- `--ds-popover-offset` (8px) is the distance to the button and the viewport edge.
- `hoverPopovers(root?)` covers buttons added later and returns a function that removes its
  listeners.
- Inside a React Dialog or Sheet use the React version: there one Escape would close both.

Browsers without [CSS anchor positioning](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_anchor_positioning)
show the surface in the middle of the viewport, and it opens on click only. Why there are two
versions: [decision 0005](../decisions/0005-native-popover-without-react.md).

## Colours

Always `neutral` and `filled-1`, whatever area opened it, so its content can be read everywhere. Components inside take
these colours. Markup without React sets `data-ds-color` and `data-ds-material` itself.

## Accessibility

React version (the version without React differs as described above):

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
