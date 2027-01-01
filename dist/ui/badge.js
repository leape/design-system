import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from '../lib/cx.js';
import { toneStyle } from '../lib/tone.js';
/** Static label, only read. For something to press, use Chip. */
export function Badge({ appearance = 'soft', size = 'xs', number, tone, toneForeground, className, style, children, ...props }) {
    const accent = toneStyle(tone, toneForeground);
    return (_jsxs("span", { className: cx('ds-badge', `ds-badge--${appearance}`, `ds-badge--${size}`, className), style: accent ? { ...style, ...accent } : style, ...props, children: [number !== undefined && _jsx("span", { className: "ds-badge-number", children: number }), number !== undefined && children ? ' ' : null, children && _jsx("span", { className: "ds-badge-text", children: children })] }));
}
