import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Slot, Slottable } from '@radix-ui/react-slot';
import { isExternal } from '../dom/link.js';
import { cx } from '../lib/cx.js';
import { devError } from '../lib/dev.js';
import { toneStyle } from '../lib/tone.js';
import { Icon } from './icon.js';
/**
 * Text link. External targets open in a new tab and say so to screen readers;
 * an explicit `target` wins over the detection.
 */
export function Link({ ownOrigin, newTabLabel, icon = false, tone, asChild = false, href, target, rel, className, style, children, ...props }) {
    const external = href !== undefined && isExternal(href, ownOrigin);
    const resolvedTarget = target ?? (external ? '_blank' : undefined);
    const newTab = resolvedTarget === '_blank';
    if (newTab && !newTabLabel) {
        devError('Link: a link that opens a new tab needs `newTabLabel` for screen readers.');
    }
    const accent = toneStyle(tone);
    const Comp = asChild ? Slot : 'a';
    return (_jsxs(Comp
    // Left out when unset, so with asChild the child's own attributes stay
    , { ...(href !== undefined && { href }), ...(resolvedTarget !== undefined && { target: resolvedTarget }), ...(newTab ? { rel: cx('noopener noreferrer', rel) } : rel !== undefined && { rel }), className: cx('ds-link', className), style: accent ? { ...style, ...accent } : style, ...props, children: [_jsx(Slottable, { children: children }), icon && (_jsxs("span", { className: "ds-link-icon", "aria-hidden": "true", children: ['\u2060', _jsx(Icon, { name: external ? 'arrowUpRight' : 'arrowRight' })] })), newTab && newTabLabel && _jsxs("span", { className: "ds-link-hint", children: [" (", newTabLabel, ")"] })] }));
}
