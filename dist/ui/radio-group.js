import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import { useId } from 'react';
import { cx } from '../lib/cx.js';
import { useFieldGroup } from '../lib/field.js';
/** Group of mutually exclusive options (Radix RadioGroup; arrow keys move the selection). */
export function RadioGroup({ id, invalid, className, 'aria-describedby': describedBy, 'aria-invalid': ariaInvalid, 'aria-label': label, 'aria-labelledby': labelledBy, ...props }) {
    const { invalid: isInvalid, ...field } = useFieldGroup({
        id,
        invalid,
        'aria-describedby': describedBy,
        'aria-label': label,
        'aria-labelledby': labelledBy,
    });
    return (_jsx(RadioGroupPrimitive.Root, { ...field, "aria-invalid": isInvalid ? true : ariaInvalid, className: cx('ds-radio-group', className), ...props }));
}
/**
 * One option. `children` become its visible label (linked via `id`/`htmlFor`).
 * Without children, give the item an `aria-label` or your own label.
 * `className` and `ref` go to the radio button itself.
 */
export function RadioGroupItem({ className, children, id, ...props }) {
    const generatedId = useId();
    const itemId = id ?? generatedId;
    const item = (_jsx(RadioGroupPrimitive.Item, { id: itemId, className: cx('ds-radio-group-item', className), ...props, children: _jsx(RadioGroupPrimitive.Indicator, { className: "ds-radio-group-indicator" }) }));
    if (children === undefined || children === null)
        return item;
    return (_jsxs("div", { className: "ds-radio-group-option", children: [item, _jsx("label", { className: "ds-radio-group-label", htmlFor: itemId, children: children })] }));
}
