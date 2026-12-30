import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Slot, Slottable } from '@radix-ui/react-slot';
import { cx } from '../lib/cx.js';
/**
 * Bottom navigation bar. It adds the bottom safe-area padding but does not position itself:
 * the product decides where it sits (e.g. `position: sticky` or fixed in its own layout).
 */
export function TabBar({ items, activeId, onSelect, appearance = 'icon-text', className, children, ...props }) {
    return (_jsx("nav", { className: cx('ds-tab-bar', `ds-tab-bar--${appearance}`, className), ...props, children: items ? (_jsx(TabBarList, { children: items.map((item) => {
                const icon = appearance === 'icon-text' ? item.icon : undefined;
                const select = () => onSelect?.(item.id);
                return item.href ? (_jsx(TabBarItem, { active: item.id === activeId, icon: icon, asChild: true, children: _jsx("a", { href: item.href, onClick: select, children: _jsx("span", { className: "ds-tab-bar-label", children: item.label }) }) }, item.id)) : (_jsx(TabBarItem, { active: item.id === activeId, icon: icon, onClick: select, children: item.label }, item.id));
            }) })) : (children) }));
}
/** The list of entries inside a `TabBar`. */
export function TabBarList({ className, ...props }) {
    return _jsx("ul", { className: cx('ds-tab-bar-list', className), ...props });
}
/** One entry: a `<button>` by default, or the child element with `asChild`. */
export function TabBarItem({ active = false, asChild = false, icon, className, children, type, ...props }) {
    const classes = cx('ds-tab-bar-action', className);
    const current = active ? 'page' : undefined;
    const iconNode = icon ? (_jsx("span", { className: "ds-tab-bar-icon", "aria-hidden": "true", children: icon })) : null;
    return (_jsx("li", { className: "ds-tab-bar-item", children: asChild ? (_jsxs(Slot, { className: classes, "aria-current": current, ...props, children: [iconNode, _jsx(Slottable, { children: children })] })) : (_jsxs("button", { type: type ?? 'button', className: classes, "aria-current": current, ...props, children: [iconNode, _jsx("span", { className: "ds-tab-bar-label", children: children })] })) }));
}
