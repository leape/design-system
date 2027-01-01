import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, createElement, useContext, useMemo, } from 'react';
import { cx } from '../lib/cx.js';
import { devError } from '../lib/dev.js';
import { defaultIcons, } from '../lib/icon-registry.js';
const IconContext = createContext({});
/** Replaces named design-system icons for everything below it. Nested providers extend outer ones. */
export function IconProvider({ icons, children }) {
    const outer = useContext(IconContext);
    const value = useMemo(() => ({ ...outer, ...icons }), [outer, icons]);
    return _jsx(IconContext.Provider, { value: value, children: children });
}
/** The effective component for a named design-system icon (product override or Lucide default). */
export function useIcon(name) {
    const overrides = useContext(IconContext);
    return overrides[name] ?? defaultIcons[name];
}
/** Renders an icon with design-system size and stroke tokens and correct accessibility attributes. */
export function Icon({ name, as, size, label, className, ...props }) {
    const named = useIcon(name ?? 'check');
    const Component = as ?? named;
    if (label !== undefined && !label.trim()) {
        devError('Icon `label` must not be empty; omit it for a decorative icon.');
    }
    const a11y = label?.trim()
        ? { role: 'img', 'aria-label': label }
        : { 'aria-hidden': true };
    // createElement: the component is a stable reference (module default or provider value)
    return createElement(Component, {
        className: cx('ds-icon', size && `ds-icon--${size}`, className),
        focusable: 'false',
        ...a11y,
        ...props,
    });
}
