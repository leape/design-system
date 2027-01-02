# Sheet

## Purpose

Modal panel that slides up from the bottom edge, for options and short tasks on a phone
(Radix Dialog). Same behaviour as [Dialog](dialog.md), different placement.

## Parts

| Part               | Element                    | Class                                     |
| ------------------ | -------------------------- | ----------------------------------------- |
| `Sheet`            | none (state root)          |                                           |
| `SheetTrigger`     | `button` (asChild)         | `ds-sheet-trigger`                        |
| `SheetContent`     | portal: backdrop + surface | `ds-overlay`, `ds-sheet ds-sheet--bottom` |
| (grab handle)      | `div`, `aria-hidden`       | `ds-sheet-handle`                         |
| `SheetHeader`      | `div`                      | `ds-sheet-header`                         |
| `SheetTitle`       | `h2`                       | `ds-sheet-title`                          |
| `SheetDescription` | `p`                        | `ds-sheet-description`                    |
| `SheetFooter`      | `div`                      | `ds-sheet-footer`                         |
| `SheetClose`       | `button` (asChild)         | `ds-sheet-close`                          |

## Props

| Prop                   | Type                      | Default    | Notes                                              |
| ---------------------- | ------------------------- | ---------- | -------------------------------------------------- |
| `open` / `defaultOpen` | `boolean`                 | `false`    | `Sheet`: controlled / uncontrolled                 |
| `onOpenChange`         | `(open: boolean) => void` |            | `Sheet`                                            |
| `side`                 | `'bottom'`                | `'bottom'` | `SheetContent`; v0.1 supports the bottom edge only |
| `asChild`              | `boolean`                 | `false`    | `SheetTrigger`, `SheetClose`: use a DS `Button`    |
| `className`            | `string`                  |            | Merged with the part class                         |

All other props of the Radix part or element and `ref` are passed through.

Usage tokens on `.ds-sheet`: `--ds-sheet-max-width` (40rem), `--ds-sheet-max-height` (85dvh),
`--ds-sheet-padding`, `--ds-sheet-gap`, `--ds-sheet-radius`, `--ds-sheet-handle-color`.
The handle is decorative; hide it with a product rule on `.ds-sheet-handle` if not wanted.

## Colours

Always `neutral` and `filled-1`, whatever area opened it, so its content can be read everywhere. Components inside take
these colours.

## Accessibility

- `role="dialog"`, named by `SheetTitle` (required) and described by `SheetDescription`.
- Focus moves inside on open, is trapped, and returns to the trigger on close. Escape and a tap on the backdrop close the sheet.
- Content taller than `--ds-sheet-max-height` scrolls inside the sheet; the page behind is locked (`ds-scroll-locked` on `<html>`, CSP-safe). See [decision 0001](../decisions/0001-own-overlay-and-scroll-lock.md).
- The bottom padding includes the safe area (`--ds-safe-bottom`), the side padding the left/right safe areas.
- Motion: at `full` the sheet slides up on the spring curve; at `reduced` it only fades; at `off` it appears instantly.

## Example

```tsx
import { Button } from '@leape/design-system/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@leape/design-system/ui/sheet';

<Sheet>
  <SheetTrigger asChild>
    <Button>Sort</Button>
  </SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>Sort entries</SheetTitle>
      <SheetDescription>Applies to every list.</SheetDescription>
    </SheetHeader>
    {/* options */}
    <SheetFooter>
      <SheetClose asChild>
        <Button variant="primary">Done</Button>
      </SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>;
```
