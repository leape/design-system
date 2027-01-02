import { jsx as _jsx } from "react/jsx-runtime";
import * as SwitchPrimitive from '@radix-ui/react-switch';
import { cx } from '../lib/cx.js';
import { useFieldControl } from '../lib/field.js';
/** On/off switch (Radix Switch, `role="switch"`, state in `aria-checked`). */
export function Switch({ id, 'aria-describedby': describedBy, className, ...props }) {
    const field = useFieldControl({ id, 'aria-describedby': describedBy });
    return (_jsx(SwitchPrimitive.Root, { id: field.id, "aria-describedby": field['aria-describedby'], className: cx('ds-switch', className), ...props, children: _jsx(SwitchPrimitive.Thumb, { className: "ds-switch-thumb" }) }));
}
