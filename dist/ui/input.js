import { jsx as _jsx } from "react/jsx-runtime";
import { cx } from '../lib/cx.js';
/** Single-line text field (native `<input>`). */
export function Input({ invalid, className, 'aria-invalid': ariaInvalid, ...props }) {
    return (_jsx("input", { className: cx('ds-input', className), "aria-invalid": invalid ? true : ariaInvalid, ...props }));
}
