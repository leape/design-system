import { jsx as _jsx } from "react/jsx-runtime";
import * as LabelPrimitive from '@radix-ui/react-label';
import { cx } from '../lib/cx.js';
/** Text label for a form control (Radix Label; use `htmlFor` or wrap the control). */
export function Label({ className, ...props }) {
    return _jsx(LabelPrimitive.Root, { className: cx('ds-label', className), ...props });
}
