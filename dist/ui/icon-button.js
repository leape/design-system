import { jsx as _jsx } from "react/jsx-runtime";
import { cx } from '../lib/cx.js';
import { devError } from '../lib/dev.js';
import { Button } from './button.js';
/** Square button that shows only an icon. The icon itself should be `aria-hidden`. */
export function IconButton({ label, size = 'md', className, ...props }) {
    if (!label.trim())
        devError('IconButton needs a non-empty `label` for its accessible name.');
    return (_jsx(Button, { size: "icon", "aria-label": label, className: cx(`ds-button--${size}`, 'ds-icon-button', className), ...props }));
}
