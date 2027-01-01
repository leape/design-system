import { jsx as _jsx } from "react/jsx-runtime";
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { createContext, useCallback, useContext, useState, } from 'react';
import { cx } from './cx.js';
import { useScrollLock } from './scroll-lock.js';
/**
 * Shared modal layer for Dialog and Sheet (design.md D5).
 * Radix `Dialog.Overlay` is never rendered: its scroll lock injects a <style> element,
 * which a strict CSP blocks. ModalRoot locks scrolling via `useScrollLock` instead and
 * ModalOverlay renders the backdrop.
 */
const ModalOpenContext = createContext(false);
/** Radix Dialog root (always modal) with the DS scroll lock. */
export function ModalRoot({ open: openProp, defaultOpen = false, onOpenChange, children, }) {
    const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
    const controlled = openProp !== undefined;
    const open = controlled ? openProp : uncontrolledOpen;
    const handleOpenChange = useCallback((next) => {
        if (!controlled)
            setUncontrolledOpen(next);
        onOpenChange?.(next);
    }, [controlled, onOpenChange]);
    useScrollLock(open);
    return (_jsx(ModalOpenContext, { value: open, children: _jsx(DialogPrimitive.Root, { open: open, onOpenChange: handleOpenChange, children: children }) }));
}
/**
 * Backdrop `<div class="ds-overlay">`. Place it as a direct child of `Dialog.Portal`, so
 * Radix Presence keeps it mounted until its exit animation ends. A tap on it closes the
 * layer (Radix treats it as an outside pointer-down).
 */
export function ModalOverlay({ className, ...props }) {
    const open = useContext(ModalOpenContext);
    return (_jsx("div", { "aria-hidden": "true", ...props, className: cx('ds-overlay', className), "data-state": open ? 'open' : 'closed' }));
}
