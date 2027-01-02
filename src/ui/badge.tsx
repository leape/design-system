import type { ComponentPropsWithRef } from 'react';
import { cx } from '../lib/cx.js';
import { toneStyle } from '../lib/tone.js';

export type BadgeAppearance = 'outline' | 'soft' | 'solid';
export type BadgeSize = 'xs' | 'sm' | 'md';

export type BadgeProps = ComponentPropsWithRef<'span'> & {
  /** `outline`: border. `soft`: tinted surface. `solid`: filled. Default `soft`. */
  appearance?: BadgeAppearance | undefined;
  /** Height on the shared scale. Default `xs`. */
  size?: BadgeSize | undefined;
  /** Number in a circle at the start; without children the badge is only the circle. */
  number?: number | string | undefined;
  /** Accent colour as HSL channels (`"200 80% 40%"`); sets `--ds-tone` only. */
  tone?: string | undefined;
  /** Text colour on the accent surface as HSL channels; sets `--ds-tone-foreground` only. */
  toneForeground?: string | undefined;
};

/** Static label, only read. For something to press, use Chip. */
export function Badge({
  appearance = 'soft',
  size = 'xs',
  number,
  tone,
  toneForeground,
  className,
  style,
  children,
  ...props
}: BadgeProps) {
  const accent = toneStyle(tone, toneForeground);
  return (
    <span
      className={cx('ds-badge', `ds-badge--${appearance}`, `ds-badge--${size}`, className)}
      style={accent ? { ...style, ...accent } : style}
      {...props}
    >
      {number !== undefined && <span className="ds-badge-number">{number}</span>}
      {/* Not visible, but keeps number and text apart when read out or copied */}
      {number !== undefined && children ? ' ' : null}
      {children && <span className="ds-badge-text">{children}</span>}
    </span>
  );
}
