import { jsx as _jsx } from "react/jsx-runtime";
import * as SwitchPrimitive from '@radix-ui/react-switch';
import { cx } from '../lib/cx.js';
/** On/off switch (Radix Switch, `role="switch"`, state in `aria-checked`). */
export function Switch({ className, ...props }) {
    return (_jsx(SwitchPrimitive.Root, { className: cx('ds-switch', className), ...props, children: _jsx(SwitchPrimitive.Thumb, { className: "ds-switch-thumb" }) }));
}
