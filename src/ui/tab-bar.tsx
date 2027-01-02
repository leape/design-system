import { Slot, Slottable } from '@radix-ui/react-slot';
import type { ComponentPropsWithRef, ReactNode } from 'react';
import { cx } from '../lib/cx.js';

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
export function TabBar({
  items,
  activeId,
  onSelect,
  appearance = 'icon-text',
  className,
  children,
  ...props
}: TabBarProps) {
  return (
    <nav className={cx('ds-tab-bar', `ds-tab-bar--${appearance}`, className)} {...props}>
      {items ? (
        <TabBarList>
          {items.map((item) => {
            const icon = appearance === 'icon-text' ? item.icon : undefined;
            const select = () => onSelect?.(item.id);
            return item.href ? (
              <TabBarItem key={item.id} active={item.id === activeId} icon={icon} asChild>
                <a href={item.href} onClick={select}>
                  <span className="ds-tab-bar-label">{item.label}</span>
                </a>
              </TabBarItem>
            ) : (
              <TabBarItem key={item.id} active={item.id === activeId} icon={icon} onClick={select}>
                {item.label}
              </TabBarItem>
            );
          })}
        </TabBarList>
      ) : (
        children
      )}
    </nav>
  );
}

/** The list of entries inside a `TabBar`. */
export function TabBarList({ className, ...props }: TabBarListProps) {
  return <ul className={cx('ds-tab-bar-list', className)} {...props} />;
}

/** One entry: a `<button>` by default, or the child element with `asChild`. */
export function TabBarItem({
  active = false,
  asChild = false,
  icon,
  className,
  children,
  type,
  ...props
}: TabBarItemProps) {
  const classes = cx('ds-tab-bar-action', className);
  const current = active ? 'page' : undefined;
  const iconNode = icon ? (
    <span className="ds-tab-bar-icon" aria-hidden="true">
      {icon}
    </span>
  ) : null;

  return (
    <li className="ds-tab-bar-item">
      {asChild ? (
        <Slot className={classes} aria-current={current} {...props}>
          {iconNode}
          <Slottable>{children}</Slottable>
        </Slot>
      ) : (
        <button type={type ?? 'button'} className={classes} aria-current={current} {...props}>
          {iconNode}
          <span className="ds-tab-bar-label">{children}</span>
        </button>
      )}
    </li>
  );
}
