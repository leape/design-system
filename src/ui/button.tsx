import { Slot } from '@radix-ui/react-slot';
import type { ComponentPropsWithRef } from 'react';
import { cx } from '../lib/cx.js';

export type ButtonVariant = 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

export type ButtonProps = ComponentPropsWithRef<'button'> & {
  /** Visual style. Default `default`. */
  variant?: ButtonVariant | undefined;
  /** Height and padding. `icon` is square. Default `md`. */
  size?: ButtonSize | undefined;
  /** Render the single child element (e.g. a link) with button styles instead of a `<button>`. */
  asChild?: boolean | undefined;
};

/** Action button. Renders `<button type="button">` unless `type` or `asChild` is given. */
export function Button({
  variant = 'default',
  size = 'md',
  asChild = false,
  className,
  type,
  ...props
}: ButtonProps) {
  const classes = cx('ds-button', `ds-button--${variant}`, `ds-button--${size}`, className);
  if (asChild) return <Slot className={classes} {...props} />;
  return <button type={type ?? 'button'} className={classes} {...props} />;
}
