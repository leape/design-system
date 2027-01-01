import { jsx as _jsx } from "react/jsx-runtime";
import * as PopoverPrimitive from '@radix-ui/react-popover';
import { cx } from '../lib/cx.js';
import { devError } from '../lib/dev.js';
/**
 * Non-modal surface next to its trigger, opened on click or tap (Radix Popover).
 * Controlled via `open`/`onOpenChange` or uncontrolled.
 */
export function Popover(props) {
    return _jsx(PopoverPrimitive.Root, { ...props });
}
/** Toggles the popover. Use `asChild` to render a DS Button or IconButton. */
export function PopoverTrigger({ className, ...props }) {
    return _jsx(PopoverPrimitive.Trigger, { className: cx('ds-popover-trigger', className), ...props });
}
/** Optional: positions the popover at this element instead of the trigger. */
export function PopoverAnchor(props) {
    return _jsx(PopoverPrimitive.Anchor, { ...props });
}
/**
 * Popover surface without arrow, rendered in a portal. Placed below the trigger by default.
 * Needs `aria-label` or `aria-labelledby`.
 */
export function PopoverContent({ side = 'bottom', sideOffset = 8, collisionPadding = 8, className, ...props }) {
    if (!props['aria-label']?.trim() && !props['aria-labelledby']) {
        devError('PopoverContent needs `aria-label` or `aria-labelledby` as its accessible name.');
    }
    return (_jsx(PopoverPrimitive.Portal, { children: _jsx(PopoverPrimitive.Content, { side: side, sideOffset: sideOffset, collisionPadding: collisionPadding, className: cx('ds-popover', className), ...props }) }));
}
/** Closes the popover. Use `asChild` to render a DS Button or IconButton. */
export function PopoverClose({ className, ...props }) {
    return _jsx(PopoverPrimitive.Close, { className: cx('ds-popover-close', className), ...props });
}
