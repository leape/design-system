import type { ComponentPropsWithRef } from 'react';
import type { ColorName, Material } from '../colors.js';
import { cx } from '../lib/cx.js';

export type BadgeSize = 'xs' | 'sm' | 'md';

export type BadgeProps = Omit<ComponentPropsWithRef<'span'>, 'color'> & {
  /** Role or colour, e.g. `primary` or `turquoise`. Without it, the colour of the surroundings. */
  color?: ColorName | undefined;
  /** Surface, see docs/colors.md. Default `outlined`. */
  material?: Material | undefined;
  /** Height on the shared scale. Default `xs`. */
  size?: BadgeSize | undefined;
  /** Number in a circle at the start; without children the badge is only the circle. */
  number?: number | string | undefined;
};

/** Static label, only read. For something to press, use Chip. */
export function Badge({
  color,
  material = 'outlined',
  size = 'xs',
  number,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cx('ds-badge', `ds-badge--${size}`, className)}
      data-ds-color={color}
      data-ds-material={material}
      {...props}
    >
      {number !== undefined && <span className="ds-badge-number">{number}</span>}
      {/* Not visible, but keeps number and text apart when read out or copied */}
      {number !== undefined && children ? ' ' : null}
      {children && <span className="ds-badge-text">{children}</span>}
    </span>
  );
}
