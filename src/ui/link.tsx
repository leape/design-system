import { Slot, Slottable } from '@radix-ui/react-slot';
import type { ComponentPropsWithRef } from 'react';
import type { ColorName } from '../colors.js';
import { isExternal } from '../dom/link.js';
import { cx } from '../lib/cx.js';
import { devError } from '../lib/dev.js';
import { Icon } from './icon.js';

export type LinkProps = Omit<ComponentPropsWithRef<'a'>, 'color'> & {
  /** Origin of the product (`"https://example.com"`); absolute URLs on this host stay in the same tab. */
  ownOrigin?: string | undefined;
  /** Screen reader hint for links that open a new tab, in the page language (`"opens in a new tab"`). */
  newTabLabel?: string | undefined;
  /** Arrow after the text: right for internal, up-right for external targets. Default `false`. */
  icon?: boolean | undefined;
  /** Role or colour, e.g. `primary`. Without it, the link has the colour of the text around it. */
  color?: ColorName | undefined;
  /** Render the single child element (e.g. a router link) with link styles instead of an `<a>`. */
  asChild?: boolean | undefined;
};

/**
 * Text link. External targets open in a new tab and say so to screen readers;
 * an explicit `target` wins over the detection.
 */
export function Link({
  ownOrigin,
  newTabLabel,
  icon = false,
  color,
  asChild = false,
  href,
  target,
  rel,
  className,
  children,
  ...props
}: LinkProps) {
  const external = href !== undefined && isExternal(href, ownOrigin);
  const resolvedTarget = target ?? (external ? '_blank' : undefined);
  const newTab = resolvedTarget === '_blank';
  if (newTab && !newTabLabel) {
    devError('Link: a link that opens a new tab needs `newTabLabel` for screen readers.');
  }

  const Comp = asChild ? Slot : 'a';
  return (
    <Comp
      // Left out when unset, so with asChild the child's own attributes stay
      {...(href !== undefined && { href })}
      {...(resolvedTarget !== undefined && { target: resolvedTarget })}
      {...(newTab ? { rel: cx('noopener noreferrer', rel) } : rel !== undefined && { rel })}
      className={cx('ds-link', className)}
      // A link has no surface. `transparent` keeps the one around it, so the colour can be read there
      {...(color !== undefined && { 'data-ds-color': color, 'data-ds-material': 'transparent' })}
      {...props}
    >
      <Slottable>{children}</Slottable>
      {icon && (
        <span className="ds-link-icon" aria-hidden="true">
          {/* Word joiner: keeps the arrow on the line of the last word */}
          {'\u2060'}
          <Icon name={external ? 'arrowUpRight' : 'arrowRight'} />
        </span>
      )}
      {newTab && newTabLabel && <span className="ds-link-hint"> ({newTabLabel})</span>}
    </Comp>
  );
}
