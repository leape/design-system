import { Slot, Slottable } from '@radix-ui/react-slot';
import type { ComponentPropsWithRef } from 'react';
import { isExternal } from '../dom/link.js';
import { cx } from '../lib/cx.js';
import { devError } from '../lib/dev.js';
import { toneStyle } from '../lib/tone.js';
import { Icon } from './icon.js';

export type LinkProps = ComponentPropsWithRef<'a'> & {
  /** Origin of the product (`"https://example.com"`); absolute URLs on this host stay in the same tab. */
  ownOrigin?: string | undefined;
  /** Screen reader hint for links that open a new tab, in the page language (`"opens in a new tab"`). */
  newTabLabel?: string | undefined;
  /** Arrow after the text: right for internal, up-right for external targets. Default `false`. */
  icon?: boolean | undefined;
  /** Underline colour on hover as HSL channels (`"200 80% 40%"`); sets `--ds-tone` only. */
  tone?: string | undefined;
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
  tone,
  asChild = false,
  href,
  target,
  rel,
  className,
  style,
  children,
  ...props
}: LinkProps) {
  const external = href !== undefined && isExternal(href, ownOrigin);
  const resolvedTarget = target ?? (external ? '_blank' : undefined);
  const newTab = resolvedTarget === '_blank';
  if (newTab && !newTabLabel) {
    devError('Link: a link that opens a new tab needs `newTabLabel` for screen readers.');
  }

  const accent = toneStyle(tone);
  const Comp = asChild ? Slot : 'a';
  return (
    <Comp
      // Left out when unset, so with asChild the child's own attributes stay
      {...(href !== undefined && { href })}
      {...(resolvedTarget !== undefined && { target: resolvedTarget })}
      {...(newTab ? { rel: cx('noopener noreferrer', rel) } : rel !== undefined && { rel })}
      className={cx('ds-link', className)}
      style={accent ? { ...style, ...accent } : style}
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
