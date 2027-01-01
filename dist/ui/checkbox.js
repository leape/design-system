import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { useId } from 'react';
import { cx } from '../lib/cx.js';
import { FieldContext, useFieldControl, useFieldGroup } from '../lib/field.js';
import { devError } from '../lib/dev.js';
import { Icon } from './icon.js';
/**
 * Checkbox (Radix Checkbox). `children` become its visible label (linked via `id`/`htmlFor`).
 * Without children, give it an `aria-label` or your own label.
 * `className` and `ref` go to the checkbox itself.
 */
export function Checkbox({ invalid, className, children, id, 'aria-describedby': describedBy, 'aria-invalid': ariaInvalid, ...props }) {
    const generatedId = useId();
    const field = useFieldControl({ id, invalid, 'aria-describedby': describedBy });
    const boxId = field.id ?? generatedId;
    const box = (_jsx(CheckboxPrimitive.Root, { id: boxId, className: cx('ds-checkbox', className), "aria-describedby": field['aria-describedby'], "aria-invalid": field.invalid ? true : ariaInvalid, ...props, children: _jsxs(CheckboxPrimitive.Indicator, { className: "ds-checkbox-indicator", children: [_jsx(Icon, { name: "check", className: "ds-checkbox-check" }), _jsx(Icon, { name: "minus", className: "ds-checkbox-minus" })] }) }));
    if (children === undefined || children === null)
        return box;
    return (_jsxs("div", { className: "ds-checkbox-option", children: [box, _jsx("label", { className: "ds-checkbox-label", htmlFor: boxId, children: children })] }));
}
/**
 * Several checkboxes that belong together. Needs a Field with a label around it, `aria-label` or
 * `aria-labelledby`.
 */
export function CheckboxGroup({ id, invalid, className, children, 'aria-describedby': describedBy, 'aria-label': label, 'aria-labelledby': labelledBy, ...props }) {
    const { invalid: isInvalid, ...field } = useFieldGroup({
        id,
        invalid,
        'aria-describedby': describedBy,
        'aria-label': label,
        'aria-labelledby': labelledBy,
    });
    if (!label?.trim() && !field['aria-labelledby']) {
        devError('CheckboxGroup needs a Field with a label, `aria-label` or `aria-labelledby` as its name.');
    }
    return (_jsx("div", { role: "group", ...field, "data-invalid": isInvalid ? '' : undefined, className: cx('ds-checkbox-group', className), ...props, children: _jsx(FieldContext, { value: null, children: children }) }));
}
