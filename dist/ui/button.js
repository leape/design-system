import { jsx as _jsx } from "react/jsx-runtime";
import { Slot } from '@radix-ui/react-slot';
import { cx } from '../lib/cx.js';
/** Action button. Renders `<button type="button">` unless `type` or `asChild` is given. */
export function Button({ variant = 'default', size = 'md', asChild = false, className, type, ...props }) {
    const classes = cx('ds-button', `ds-button--${variant}`, `ds-button--${size}`, className);
    if (asChild)
        return _jsx(Slot, { className: classes, ...props });
    return _jsx("button", { type: type ?? 'button', className: classes, ...props });
}
