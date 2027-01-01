import { jsx as _jsx } from "react/jsx-runtime";
import { cx } from '../lib/cx.js';
import { useFieldControl } from '../lib/field.js';
/** Multi-line text field (native `<textarea>`); grows with its content where supported. */
export function Textarea({ invalid, className, id, 'aria-describedby': describedBy, 'aria-invalid': ariaInvalid, ...props }) {
    const field = useFieldControl({ id, invalid, 'aria-describedby': describedBy });
    return (_jsx("textarea", { className: cx('ds-textarea', className), id: field.id, "aria-describedby": field['aria-describedby'], "aria-invalid": field.invalid ? true : ariaInvalid, ...props }));
}
