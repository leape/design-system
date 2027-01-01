import { jsx as _jsx } from "react/jsx-runtime";
import { Slot } from '@radix-ui/react-slot';
import { cx } from '../lib/cx.js';
/** Surface that groups related content. */
export function Card({ asChild = false, className, ...props }) {
    const Component = asChild ? Slot : 'div';
    return _jsx(Component, { className: cx('ds-card', className), ...props });
}
export function CardHeader({ className, ...props }) {
    return _jsx("div", { className: cx('ds-card-header', className), ...props });
}
/** Card heading, `<h3>` by default; use `asChild` for another heading level. */
export function CardTitle({ asChild = false, className, ...props }) {
    const Component = asChild ? Slot : 'h3';
    return _jsx(Component, { className: cx('ds-card-title', className), ...props });
}
export function CardDescription({ className, ...props }) {
    return _jsx("p", { className: cx('ds-card-description', className), ...props });
}
export function CardContent({ className, ...props }) {
    return _jsx("div", { className: cx('ds-card-content', className), ...props });
}
export function CardFooter({ className, ...props }) {
    return _jsx("div", { className: cx('ds-card-footer', className), ...props });
}
