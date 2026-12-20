import { jsx as _jsx } from "react/jsx-runtime";
import { cx } from '../lib/cx.js';
/** Multi-line text field (native `<textarea>`); grows with its content where supported. */
export function Textarea({ invalid, className, 'aria-invalid': ariaInvalid, ...props }) {
    return (_jsx("textarea", { className: cx('ds-textarea', className), "aria-invalid": invalid ? true : ariaInvalid, ...props }));
}
