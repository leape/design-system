# Toast

## Purpose

Short, non-blocking notification at the bottom edge, optionally with one action (Radix Toast).

## Parts

| Part               | Element                     | Class                                       |
| ------------------ | --------------------------- | ------------------------------------------- |
| `ToastProvider`    | none                        |                                             |
| `ToastViewport`    | `ol` in a region            | `ds-toast-viewport`                         |
| `Toast`            | `li`                        | `ds-toast ds-toast--<variant>`              |
| `ToastTitle`       | `div`                       | `ds-toast-title`                            |
| `ToastDescription` | `div`                       | `ds-toast-description`                      |
| `ToastAction`      | DS `Button` (sm)            | `ds-button … ds-toast-action`               |
| `ToastClose`       | DS `IconButton` (ghost, sm) | `ds-button … ds-icon-button ds-toast-close` |

## Props

| Prop                                    | Type                                  | Default          | Notes                                                                                                  |
| --------------------------------------- | ------------------------------------- | ---------------- | ------------------------------------------------------------------------------------------------------ |
| `duration`                              | `number` (ms)                         | `5000`           | `ToastProvider` (all toasts) or `Toast` (one)                                                          |
| `swipeDirection`                        | `'up' \| 'down' \| 'left' \| 'right'` | `'down'`         | `ToastProvider`                                                                                        |
| `label`                                 | `string`                              | `'Notification'` | `ToastProvider`: prefix read out with each toast                                                       |
| `hotkey`                                | `string[]`                            | `['F8']`         | `ToastViewport`: moves focus to the toasts                                                             |
| `variant`                               | `'default' \| 'destructive'`          | `'default'`      | `Toast`                                                                                                |
| `open` / `defaultOpen` / `onOpenChange` |                                       |                  | `Toast`: controlled / uncontrolled                                                                     |
| `altText`                               | `string`                              | required         | `ToastAction`: how to do the same without the toast                                                    |
| `label`                                 | `string`                              | `'Close'`        | `ToastClose`: accessible name; children replace the named `close` icon here, `IconProvider` everywhere |
| `className`                             | `string`                              |                  | Merged with the part class                                                                             |

All other props of the Radix part (or Button/IconButton) and `ref` are passed through.

Render `ToastProvider` and `ToastViewport` once near the app root. `ToastViewport` is the only DS
part that positions itself (fixed at the bottom, centred, at most `--ds-toast-viewport-width`
wide, bottom padding includes `--ds-safe-bottom`), because Radix renders the toasts into it.
Stacking: `--ds-layer-toast`.

Usage tokens: on `.ds-toast-viewport` `--ds-toast-viewport-width` (26rem),
`--ds-toast-viewport-padding`; on `.ds-toast` `--ds-toast-padding`, `--ds-toast-radius`,
`--ds-toast-background`, `--ds-toast-foreground`, `--ds-toast-border-color`,
`--ds-toast-muted-foreground`, `--ds-toast-hover-background`.

## Colours

`default` is `neutral` and `filled-1`. `destructive` has the colour `critical` and the material `origin`, and its buttons adapt to
it, see [Colours](../colors.md). `ToastAction` takes the variants of [Button](button.md#variants), `ToastClose` is always
`ghost`.

## Accessibility

- Each toast is announced through a live `role="status"` region (prefix `label`, then the toast text; the action is read as `altText`).
- The timer pauses while the pointer is over a toast or focus is inside; F8 moves focus to the toasts, Escape closes the focused toast.
- Do not put the only way to do something in a toast; `altText` names the alternative.
- When the viewport is narrow for the current text size (for example 200 % text on a phone), the action moves below the text.
- Motion: toasts rise in by `--ds-reveal-distance` (no movement at `reduced`), fade out, and can be swiped down.

## Example

```tsx
import {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from '@leape/design-system/ui/toast';

<ToastProvider>
  <App />
  <Toast open={saved} onOpenChange={setSaved}>
    <ToastTitle>Entry saved</ToastTitle>
    <ToastDescription>Mood: calm, 08:30</ToastDescription>
    <ToastAction altText="Undo from the entry menu" onClick={undo}>
      Undo
    </ToastAction>
    <ToastClose />
  </Toast>
  <ToastViewport />
</ToastProvider>;
```
