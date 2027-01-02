import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { cx } from '../lib/cx.js';
import { ModalOverlay, ModalRoot } from '../lib/modal.js';
/** Modal sheet from the bottom edge (Radix Dialog). Controlled or uncontrolled like Dialog. */
export function Sheet(props) {
    return _jsx(ModalRoot, { ...props });
}
/** Opens the sheet. Use `asChild` to render a DS Button. */
export function SheetTrigger({ className, ...props }) {
    return _jsx(DialogPrimitive.Trigger, { className: cx('ds-sheet-trigger', className), ...props });
}
/** Sheet surface with grab handle and backdrop, rendered in a portal. Needs a `SheetTitle`. */
export function SheetContent({ side = 'bottom', className, children, ...props }) {
    return (_jsxs(DialogPrimitive.Portal, { children: [_jsx(ModalOverlay, {}), _jsxs(DialogPrimitive.Content, { className: cx('ds-sheet', `ds-sheet--${side}`, className), ...props, children: [_jsx("div", { className: "ds-sheet-handle", "aria-hidden": "true" }), children] })] }));
}
export function SheetHeader({ className, ...props }) {
    return _jsx("div", { className: cx('ds-sheet-header', className), ...props });
}
export function SheetFooter({ className, ...props }) {
    return _jsx("div", { className: cx('ds-sheet-footer', className), ...props });
}
/** Accessible name of the sheet (`<h2>`). */
export function SheetTitle({ className, ...props }) {
    return _jsx(DialogPrimitive.Title, { className: cx('ds-sheet-title', className), ...props });
}
/** Accessible description of the sheet (`<p>`). */
export function SheetDescription({ className, ...props }) {
    return (_jsx(DialogPrimitive.Description, { className: cx('ds-sheet-description', className), ...props }));
}
/** Closes the sheet. Use `asChild` to render a DS Button or IconButton. */
export function SheetClose({ className, ...props }) {
    return _jsx(DialogPrimitive.Close, { className: cx('ds-sheet-close', className), ...props });
}
