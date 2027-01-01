import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from '../lib/cx.js';
import { devError } from '../lib/dev.js';
/**
 * Loading indicator in the current text colour. Follows the motion levels.
 * Without `children` and `label` it is decorative, e.g. inside a Button with text.
 */
export function Loader({ variant = 'spinner', size, label, className, children, ...props }) {
    if (label !== undefined && !label.trim()) {
        devError('Loader `label` must not be empty; omit it for a decorative loader.');
    }
    const hiddenText = label?.trim();
    const a11y = hiddenText ? { role: 'status' } : children ? undefined : { 'aria-hidden': true };
    return (_jsxs("span", { className: cx('ds-loader', `ds-loader--${variant}`, size && `ds-loader--${size}`, className), ...a11y, ...props, children: [_jsx("span", { className: "ds-loader-mark", "aria-hidden": "true", children: variant === 'dots' ? (_jsxs(_Fragment, { children: [_jsx("span", { className: "ds-loader-dot" }), _jsx("span", { className: "ds-loader-dot" }), _jsx("span", { className: "ds-loader-dot" })] })) : (_jsx("span", { className: "ds-loader-ring" })) }), children && _jsx("span", { className: "ds-loader-text", children: children }), hiddenText && _jsx("span", { className: "ds-loader-label", children: hiddenText })] }));
}
