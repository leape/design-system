import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef } from 'react';
import { cx } from '../lib/cx.js';
import { useFieldControl } from '../lib/field.js';
import { Icon } from './icon.js';
/**
 * Choice of one option from a list (native `<select>`, children are `<option>` and `<optgroup>`).
 * `className` and `style` go to the surrounding `ds-select`, everything else to the `<select>`.
 *
 * Not built on Radix Select: it injects `<style>` elements, which a strict CSP blocks.
 */
export function Select({ placeholder, invalid, className, style, children, id, 'aria-describedby': describedBy, 'aria-invalid': ariaInvalid, ...props }) {
    const field = useFieldControl({ id, invalid, 'aria-describedby': describedBy });
    const rootRef = useRef(null);
    // Escape closes only the open list, not a Radix layer around it (Dialog, Sheet, Popover). Radix
    // listens on the document in the capture phase, so the window is the only place before it.
    useEffect(() => {
        if (!globalThis.CSS?.supports?.('selector(select:open)'))
            return;
        function onKeyDown(event) {
            if (event.key === 'Escape' && rootRef.current?.querySelector('select:open')) {
                event.stopPropagation();
            }
        }
        window.addEventListener('keydown', onKeyDown, true);
        return () => window.removeEventListener('keydown', onKeyDown, true);
    }, []);
    // Without a start value the browser would skip the disabled placeholder
    const startsEmpty = placeholder !== undefined && props.value === undefined && props.defaultValue === undefined;
    return (_jsxs("span", { ref: rootRef, className: cx('ds-select', className), style: style, children: [_jsxs("select", { className: "ds-select-control", id: field.id, "aria-describedby": field['aria-describedby'], "aria-invalid": field.invalid ? true : ariaInvalid, ...props, ...(startsEmpty && { defaultValue: '' }), children: [placeholder !== undefined && (_jsx("option", { value: "", disabled: true, hidden: true, "data-placeholder": "", children: placeholder })), children] }), _jsx(Icon, { name: "chevronDown", className: "ds-select-icon" })] }));
}
