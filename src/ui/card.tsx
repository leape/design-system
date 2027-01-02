import { Slot } from '@radix-ui/react-slot';
import type { ComponentPropsWithRef } from 'react';
import { cx } from '../lib/cx.js';

type SlottableProps<E extends 'div' | 'h3' | 'p'> = ComponentPropsWithRef<E> & {
  /** Render the single child element with this part's styles instead of the default element. */
  asChild?: boolean | undefined;
};

export type CardProps = SlottableProps<'div'>;
export type CardHeaderProps = ComponentPropsWithRef<'div'>;
export type CardTitleProps = SlottableProps<'h3'>;
export type CardDescriptionProps = ComponentPropsWithRef<'p'>;
export type CardContentProps = ComponentPropsWithRef<'div'>;
export type CardFooterProps = ComponentPropsWithRef<'div'>;

/** Surface that groups related content. */
export function Card({ asChild = false, className, ...props }: CardProps) {
  const Component = asChild ? Slot : 'div';
  return <Component className={cx('ds-card', className)} {...props} />;
}

export function CardHeader({ className, ...props }: CardHeaderProps) {
  return <div className={cx('ds-card-header', className)} {...props} />;
}

/** Card heading, `<h3>` by default; use `asChild` for another heading level. */
export function CardTitle({ asChild = false, className, ...props }: CardTitleProps) {
  const Component = asChild ? Slot : 'h3';
  return <Component className={cx('ds-card-title', className)} {...props} />;
}

export function CardDescription({ className, ...props }: CardDescriptionProps) {
  return <p className={cx('ds-card-description', className)} {...props} />;
}

export function CardContent({ className, ...props }: CardContentProps) {
  return <div className={cx('ds-card-content', className)} {...props} />;
}

export function CardFooter({ className, ...props }: CardFooterProps) {
  return <div className={cx('ds-card-footer', className)} {...props} />;
}
