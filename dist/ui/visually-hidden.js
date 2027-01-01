import { jsx as _jsx } from "react/jsx-runtime";
import * as VisuallyHiddenPrimitive from '@radix-ui/react-visually-hidden';
import { cx } from '../lib/cx.js';
/** Content for screen readers only (Radix VisuallyHidden). Needs no stylesheet. */
export function VisuallyHidden({ className, ...props }) {
    return (_jsx(VisuallyHiddenPrimitive.Root, { className: cx('ds-visually-hidden', className), ...props }));
}
