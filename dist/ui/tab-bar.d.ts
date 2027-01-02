import type { ComponentPropsWithRef, ReactNode } from 'react';
export type TabBarAppearance = 'text' | 'icon-text';
export type TabBarEntry = {
    id: string;
    label: string;
    /** Decorative icon shown above the label (appearance `icon-text`). */
    icon?: ReactNode;
    /** Renders the entry as a link instead of a button. */
    href?: string | undefined;
};
export type TabBarProps = Omit<ComponentPropsWithRef<'nav'>, 'onSelect'> & {
    /** Accessible name of the navigation landmark. */
    'aria-label': string;
    /** Convenience API. For router links, compose `TabBarList` and `TabBarItem` as children instead. */
    items?: TabBarEntry[] | undefined;
    /** `id` of the current entry; gets `aria-current="page"`. */
    activeId?: string | undefined;
    /** Called with the entry `id` on activation (click, Enter, Space). */
    onSelect?: ((id: string) => void) | undefined;
    /** Default `icon-text`. */
    appearance?: TabBarAppearance | undefined;
};
export type TabBarListProps = ComponentPropsWithRef<'ul'>;
export type TabBarItemProps = ComponentPropsWithRef<'button'> & {
    /** Marks the current entry (`aria-current="page"`, indicator, heavier weight). */
    active?: boolean | undefined;
    /** Render the single child element (e.g. a router link) instead of a `<button>`. */
    asChild?: boolean | undefined;
    /** Decorative icon placed before the content. */
    icon?: ReactNode;
};
/**
 * Bottom navigation bar. It adds the bottom safe-area padding but does not position itself:
 * the product decides where it sits (e.g. `position: sticky` or fixed in its own layout).
 */
export declare function TabBar({ items, activeId, onSelect, appearance, className, children, ...props }: TabBarProps): import("react").JSX.Element;
/** The list of entries inside a `TabBar`. */
export declare function TabBarList({ className, ...props }: TabBarListProps): import("react").JSX.Element;
/** One entry: a `<button>` by default, or the child element with `asChild`. */
export declare function TabBarItem({ active, asChild, icon, className, children, type, ...props }: TabBarItemProps): import("react").JSX.Element;
