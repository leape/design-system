import { jsx as _jsx } from "react/jsx-runtime";
import * as ToastPrimitive from '@radix-ui/react-toast';
import { cx } from '../lib/cx.js';
import { Button } from './button.js';
import { Icon } from './icon.js';
import { IconButton } from './icon-button.js';
/**
 * Wrap the app once. Toasts close after `duration` (default 5000 ms) and can be swiped
 * down to dismiss.
 */
export function ToastProvider({ duration = 5000, swipeDirection = 'down', ...props }) {
    return _jsx(ToastPrimitive.Provider, { duration: duration, swipeDirection: swipeDirection, ...props });
}
/**
 * Fixed stack at the bottom edge, above the safe area. The only DS part that positions
 * itself, because Radix renders toasts into it. Render it once inside `ToastProvider`.
 */
export function ToastViewport({ className, ...props }) {
    return _jsx(ToastPrimitive.Viewport, { className: cx('ds-toast-viewport', className), ...props });
}
/** One notification. Controlled via `open`/`onOpenChange` or uncontrolled. */
export function Toast({ variant = 'default', className, ...props }) {
    return (_jsx(ToastPrimitive.Root, { className: cx('ds-toast', `ds-toast--${variant}`, className), ...props }));
}
export function ToastTitle({ className, ...props }) {
    return _jsx(ToastPrimitive.Title, { className: cx('ds-toast-title', className), ...props });
}
export function ToastDescription({ className, ...props }) {
    return (_jsx(ToastPrimitive.Description, { className: cx('ds-toast-description', className), ...props }));
}
/** Action button inside a toast (outline Button, size `sm`). */
export function ToastAction({ altText, className, variant = 'outline', size = 'sm', ...props }) {
    return (_jsx(ToastPrimitive.Action, { altText: altText, asChild: true, children: _jsx(Button, { variant: variant, size: size, className: cx('ds-toast-action', className), ...props }) }));
}
/** Close button (ghost IconButton, size `sm`). Uses the named `close` icon; pass children to replace it here. */
export function ToastClose({ label = 'Close', variant = 'ghost', size = 'sm', className, children, ...props }) {
    return (_jsx(ToastPrimitive.Close, { asChild: true, children: _jsx(IconButton, { label: label, variant: variant, size: size, className: cx('ds-toast-close', className), ...props, children: children ?? _jsx(Icon, { name: "close" }) }) }));
}
