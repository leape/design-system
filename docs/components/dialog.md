# Dialog

## Purpose

Modal dialog for a short decision or a small form (Radix Dialog). The page behind is dimmed,
hidden from assistive technology, not clickable and does not scroll.

## Parts

| Part                | Element                    | Class                     |
| ------------------- | -------------------------- | ------------------------- |
| `Dialog`            | none (state root)          |                           |
| `DialogTrigger`     | `button` (asChild)         | `ds-dialog-trigger`       |
| `DialogContent`     | portal: backdrop + surface | `ds-overlay`, `ds-dialog` |
| `DialogHeader`      | `div`                      | `ds-dialog-header`        |
| `DialogTitle`       | `h2`                       | `ds-dialog-title`         |
| `DialogDescription` | `p`                        | `ds-dialog-description`   |
| `DialogFooter`      | `div`                      | `ds-dialog-footer`        |
| `DialogClose`       | `button` (asChild)         | `ds-dialog-close`         |

## Props

| Prop                                                                             | Type                      | Default | Notes                                             |
| -------------------------------------------------------------------------------- | ------------------------- | ------- | ------------------------------------------------- |
| `open` / `defaultOpen`                                                           | `boolean`                 | `false` | `Dialog`: controlled / uncontrolled               |
| `onOpenChange`                                                                   | `(open: boolean) => void` |         | `Dialog`                                          |
| `asChild`                                                                        | `boolean`                 | `false` | `DialogTrigger`, `DialogClose`: use a DS `Button` |
| `onEscapeKeyDown`, `onPointerDownOutside`, `onOpenAutoFocus`, `onCloseAutoFocus` | Radix handlers            |         | `DialogContent`                                   |
| `className`                                                                      | `string`                  |         | Merged with the part class                        |

All other props of the Radix part or element and `ref` are passed through. The dialog is always
modal.

Usage tokens on `.ds-dialog`: `--ds-dialog-width` (32rem), `--ds-dialog-margin`,
`--ds-dialog-padding`, `--ds-dialog-gap`, `--ds-dialog-radius`. Backdrop: `--ds-backdrop`
(`.ds-overlay`, shared with Sheet). Stacking: `--ds-layer-modal`.

## Colours

Always `neutral` and `filled-1`, whatever area opened it, so its content can be read everywhere. Components inside take
these colours.

## Accessibility

- `role="dialog"`, named by `DialogTitle` and described by `DialogDescription`. A title is required; hide it with [VisuallyHidden](visually-hidden.md) if it should not show.
- Focus moves into the dialog on open, stays inside (Tab cycles) and returns to the trigger on close.
- Escape and a click or tap on the backdrop close it.
- Page scrolling is locked with the class `ds-scroll-locked` on `<html>`, without a runtime `<style>` element, so it works under a strict CSP (`style-src 'self'`). Several open layers keep the lock until the last one closes. See [decision 0001](../decisions/0001-own-overlay-and-scroll-lock.md).
- Motion: at `full` the dialog fades in with a short rise, slight scale and blur on the spring curve; at `reduced` it only fades; at `off` it appears instantly.

## Example

```tsx
import { Button } from '@leape/design-system/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@leape/design-system/ui/dialog';

<Dialog>
  <DialogTrigger asChild>
    <Button>Delete</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Delete entry?</DialogTitle>
      <DialogDescription>The entry is removed from this day.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose asChild>
        <Button>Cancel</Button>
      </DialogClose>
      <Button variant="destructive" onClick={remove}>
        Delete
      </Button>
    </DialogFooter>
  </DialogContent>
</Dialog>;
```
