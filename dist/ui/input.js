import { jsx as _jsx } from "react/jsx-runtime";
import { cx } from '../lib/cx.js';
import { useFieldControl } from '../lib/field.js';
/** Single-line text field (native `<input>`). */
export function Input({ invalid, className, id, 'aria-describedby': describedBy, 'aria-invalid': ariaInvalid, ...props }) {
    const field = useFieldControl({ id, invalid, 'aria-describedby': describedBy });
    return (_jsx("input", { className: cx('ds-input', className), id: field.id, "aria-describedby": field['aria-describedby'], "aria-invalid": field.invalid ? true : ariaInvalid, ...props }));
}
