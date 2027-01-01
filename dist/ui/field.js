import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId } from 'react';
import { cx } from '../lib/cx.js';
import { FieldContext } from '../lib/field.js';
import { Icon } from './icon.js';
import { Label } from './label.js';
/** Label, help text and error message for one form control, connected for screen readers. */
export function Field({ label, hint, error, group = false, controlId, className, children, ...props }) {
    const id = useId();
    const control = controlId ?? `${id}-control`;
    const labelId = `${id}-label`;
    const hintId = `${id}-hint`;
    const errorId = `${id}-error`;
    const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(' ') || undefined;
    return (_jsxs("div", { className: cx('ds-field', className), ...props, children: [label &&
                (group ? (_jsx("span", { id: labelId, className: "ds-label ds-field-label", children: label })) : (_jsx(Label, { id: labelId, htmlFor: control, className: "ds-field-label", children: label }))), _jsx(FieldContext, { value: {
                    controlId: control,
                    labelId: label ? labelId : undefined,
                    describedBy,
                    invalid: !!error,
                }, children: children }), hint && (_jsx("div", { id: hintId, className: "ds-field-hint", children: hint })), _jsx("div", { "aria-live": "polite", className: "ds-field-status", children: error && (_jsxs("div", { id: errorId, className: "ds-field-error", children: [_jsx(Icon, { name: "error", className: "ds-field-error-icon" }), _jsx("span", { className: "ds-field-error-text", children: error })] })) })] }));
}
