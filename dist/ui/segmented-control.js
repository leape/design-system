import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as ToggleGroupPrimitive from '@radix-ui/react-toggle-group';
import { useState } from 'react';
import { cx } from '../lib/cx.js';
/**
 * Single choice between a few equal-width segments with a sliding indicator
 * (Radix ToggleGroup `type="single"`, exposed as `radiogroup`).
 */
export function SegmentedControl({ items, value, defaultValue, onValueChange, className, style, ...props }) {
    const [uncontrolled, setUncontrolled] = useState(defaultValue);
    const selected = value ?? uncontrolled;
    const index = items.findIndex((item) => item.value === selected);
    function handleValueChange(next) {
        // Radix reports '' when the pressed item is pressed again; a segmented control keeps its value.
        if (!next)
            return;
        if (value === undefined)
            setUncontrolled(next);
        onValueChange?.(next);
    }
    const geometry = {
        '--ds-segment-count': String(items.length),
        '--ds-segment-index': String(Math.max(index, 0)),
    };
    return (_jsxs(ToggleGroupPrimitive.Root, { type: "single", value: selected ?? '', onValueChange: handleValueChange, className: cx('ds-segmented-control', className), style: { ...style, ...geometry }, ...props, children: [index >= 0 && _jsx("span", { className: "ds-segmented-control-indicator", "aria-hidden": "true" }), items.map((item) => (_jsx(ToggleGroupPrimitive.Item, { value: item.value, disabled: item.disabled, className: "ds-segmented-control-item", children: item.label }, item.value)))] }));
}
