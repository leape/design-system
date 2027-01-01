import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { cx } from '../lib/cx.js';
import { ModalOverlay, ModalRoot } from '../lib/modal.js';
/** Modal dialog (Radix Dialog). Controlled via `open`/`onOpenChange` or uncontrolled. */
export function Dialog(props) {
    return _jsx(ModalRoot, { ...props });
}
/** Opens the dialog. Use `asChild` to render a DS Button. */
export function DialogTrigger({ className, ...props }) {
    return _jsx(DialogPrimitive.Trigger, { className: cx('ds-dialog-trigger', className), ...props });
}
/** Centred dialog surface with backdrop, rendered in a portal. Needs a `DialogTitle`. */
export function DialogContent({ className, children, ...props }) {
    return (_jsxs(DialogPrimitive.Portal, { children: [_jsx(ModalOverlay, {}), _jsx(DialogPrimitive.Content, { className: cx('ds-dialog', className), ...props, children: children })] }));
}
export function DialogHeader({ className, ...props }) {
    return _jsx("div", { className: cx('ds-dialog-header', className), ...props });
}
export function DialogFooter({ className, ...props }) {
    return _jsx("div", { className: cx('ds-dialog-footer', className), ...props });
}
/** Accessible name of the dialog (`<h2>`). */
export function DialogTitle({ className, ...props }) {
    return _jsx(DialogPrimitive.Title, { className: cx('ds-dialog-title', className), ...props });
}
/** Accessible description of the dialog (`<p>`). */
export function DialogDescription({ className, ...props }) {
    return (_jsx(DialogPrimitive.Description, { className: cx('ds-dialog-description', className), ...props }));
}
/** Closes the dialog. Use `asChild` to render a DS Button or IconButton. */
export function DialogClose({ className, ...props }) {
    return _jsx(DialogPrimitive.Close, { className: cx('ds-dialog-close', className), ...props });
}
