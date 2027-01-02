import { jsx as _jsx } from "react/jsx-runtime";
import * as PopoverPrimitive from '@radix-ui/react-popover';
import { createContext, use, useEffect, useRef, useState, } from 'react';
import { cx } from '../lib/cx.js';
import { devError } from '../lib/dev.js';
import { HOVER_CLOSE_DELAY, HOVER_OPEN_DELAY } from '../lib/hover.js';
/**
 * Non-modal surface next to its trigger, opened on click or tap (Radix Popover).
 * Controlled via `open`/`onOpenChange` or uncontrolled.
 */
export function Popover({ openOnHover = false, ...props }) {
    return openOnHover ? _jsx(HoverPopover, { ...props }) : _jsx(PopoverPrimitive.Root, { ...props });
}
const HoverContext = createContext(null);
function HoverPopover({ open: openProp, defaultOpen = false, onOpenChange, ...props }) {
    const [openState, setOpenState] = useState(defaultOpen);
    const open = openProp ?? openState;
    const byHover = useRef(false);
    const timer = useRef(undefined);
    useEffect(() => () => clearTimeout(timer.current), []);
    const setOpen = (next) => {
        setOpenState(next);
        onOpenChange?.(next);
    };
    const isHovering = () => open && byHover.current;
    const hover = {
        isHovering,
        openedByHover: () => byHover.current,
        enterTrigger: (trigger) => {
            clearTimeout(timer.current);
            if (open)
                return;
            timer.current = setTimeout(() => {
                // Do not cover a popover that is in use
                const inUse = document.activeElement?.closest('.ds-popover');
                if (inUse && !inUse.contains(trigger))
                    return;
                byHover.current = true;
                setOpen(true);
            }, HOVER_OPEN_DELAY);
        },
        enterContent: () => {
            if (open)
                clearTimeout(timer.current);
        },
        leave: () => {
            clearTimeout(timer.current);
            if (isHovering())
                timer.current = setTimeout(() => setOpen(false), HOVER_CLOSE_DELAY);
        },
        pin: () => {
            clearTimeout(timer.current);
            byHover.current = false;
        },
    };
    return (_jsx(HoverContext, { value: hover, children: _jsx(PopoverPrimitive.Root, { ...props, open: open, onOpenChange: (next) => {
                clearTimeout(timer.current);
                if (next)
                    byHover.current = false;
                setOpen(next);
            } }) }));
}
const isMouse = (event) => event.pointerType === 'mouse';
/** Toggles the popover. Use `asChild` to render a DS Button or IconButton. */
export function PopoverTrigger({ className, onClick, onPointerEnter, onPointerLeave, ...props }) {
    const hover = use(HoverContext);
    return (_jsx(PopoverPrimitive.Trigger, { className: cx('ds-popover-trigger', className), ...props, onClick: (event) => {
            onClick?.(event);
            if (event.defaultPrevented || !hover?.isHovering())
                return;
            // Radix would close it; the first click keeps it open and then acts like any click
            event.preventDefault();
            hover.pin();
            const contentId = event.currentTarget.getAttribute('aria-controls');
            if (contentId)
                document.getElementById(contentId)?.focus();
        }, onPointerEnter: (event) => {
            onPointerEnter?.(event);
            if (isMouse(event) && event.buttons === 0)
                hover?.enterTrigger(event.currentTarget);
        }, onPointerLeave: (event) => {
            onPointerLeave?.(event);
            if (isMouse(event))
                hover?.leave();
        } }));
}
/** Optional: positions the popover at this element instead of the trigger. */
export function PopoverAnchor(props) {
    return _jsx(PopoverPrimitive.Anchor, { ...props });
}
/**
 * Popover surface without arrow, rendered in a portal. Placed below the trigger by default.
 * Needs `aria-label` or `aria-labelledby`.
 */
export function PopoverContent({ side = 'bottom', sideOffset = 8, collisionPadding = 8, className, onOpenAutoFocus, onCloseAutoFocus, onPointerEnter, onPointerLeave, onPointerDownCapture, onFocusCapture, ...props }) {
    const hover = use(HoverContext);
    if (!props['aria-label']?.trim() && !props['aria-labelledby']) {
        devError('PopoverContent needs `aria-label` or `aria-labelledby` as its accessible name.');
    }
    return (_jsx(PopoverPrimitive.Portal, { children: _jsx(PopoverPrimitive.Content, { side: side, sideOffset: sideOffset, collisionPadding: collisionPadding, className: cx('ds-popover', className), ...props, onOpenAutoFocus: (event) => {
                onOpenAutoFocus?.(event);
                // The mouse only passes by: leave focus where it is
                if (hover?.openedByHover())
                    event.preventDefault();
            }, onCloseAutoFocus: (event) => {
                onCloseAutoFocus?.(event);
                if (hover?.openedByHover())
                    event.preventDefault();
            }, onPointerEnter: (event) => {
                onPointerEnter?.(event);
                if (isMouse(event))
                    hover?.enterContent();
            }, onPointerLeave: (event) => {
                onPointerLeave?.(event);
                if (isMouse(event))
                    hover?.leave();
            }, onPointerDownCapture: (event) => {
                onPointerDownCapture?.(event);
                hover?.pin();
            }, onFocusCapture: (event) => {
                onFocusCapture?.(event);
                hover?.pin();
            } }) }));
}
/** Closes the popover. Use `asChild` to render a DS Button or IconButton. */
export function PopoverClose({ className, ...props }) {
    return _jsx(PopoverPrimitive.Close, { className: cx('ds-popover-close', className), ...props });
}
