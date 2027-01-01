import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as TogglePrimitive from '@radix-ui/react-toggle';
import { cx } from '../lib/cx.js';
import { toneStyle } from '../lib/tone.js';
import { Icon } from './icon.js';
/** Toggle chip with an accent colour (Radix Toggle, state in `aria-pressed`). */
export function Pill({ appearance = 'outline', size = 'md', tone, toneForeground, className, style, children, ...props }) {
    const accent = toneStyle(tone, toneForeground);
    return (_jsxs(TogglePrimitive.Root, { className: cx('ds-pill', `ds-pill--${appearance}`, `ds-pill--${size}`, className), style: accent ? { ...style, ...accent } : style, ...props, children: [_jsx(Icon, { name: "check", className: "ds-pill-check" }), _jsx("span", { className: "ds-pill-label", children: children })] }));
}
