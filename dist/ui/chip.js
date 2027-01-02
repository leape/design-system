import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Slot } from '@radix-ui/react-slot';
import * as TogglePrimitive from '@radix-ui/react-toggle';
import { Children, cloneElement } from 'react';
import { cx } from '../lib/cx.js';
import { devError } from '../lib/dev.js';
import { toneStyle } from '../lib/tone.js';
import { Icon } from './icon.js';
/**
 * Small round button. With `pressed`, `defaultPressed` or `onPressedChange` it is selectable (Radix
 * Toggle, state in `aria-pressed`), otherwise it triggers an action with `onClick`,
 * or is a link with `asChild`.
 * For a label that is only read, use Badge.
 */
export function Chip({ pressed, defaultPressed, onPressedChange, appearance = 'outline', check = false, size = 'sm', tone, toneForeground, asChild = false, className, style, children, ...props }) {
    const selectable = pressed !== undefined || defaultPressed !== undefined || onPressedChange !== undefined;
    const accent = toneStyle(tone, toneForeground);
    const shared = {
        className: cx('ds-chip', `ds-chip--${appearance}`, `ds-chip--${size}`, className),
        style: accent ? { ...style, ...accent } : style,
        ...props,
    };
    if (asChild) {
        if (selectable)
            devError('Chip with `asChild` is a link and cannot be selected.');
        const child = Children.only(children);
        return (_jsx(Slot, { ...shared, children: cloneElement(child, undefined, _jsx("span", { className: "ds-chip-label", children: child.props.children })) }));
    }
    const label = _jsx("span", { className: "ds-chip-label", children: children });
    if (!selectable) {
        return (_jsx("button", { type: "button", ...shared, children: label }));
    }
    return (_jsxs(TogglePrimitive.Root, { type: "button", pressed: pressed, defaultPressed: defaultPressed, onPressedChange: onPressedChange, ...shared, children: [(check || appearance === 'solid') && _jsx(Icon, { name: "check", className: "ds-chip-check" }), label] }));
}
