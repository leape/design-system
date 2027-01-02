import * as ToastPrimitive from '@radix-ui/react-toast';
import type { ComponentPropsWithRef } from 'react';
import { cx } from '../lib/cx.js';
import { layer } from '../lib/layer.js';
import { Button, type ButtonBaseProps, type ButtonLook } from './button.js';
import { Icon } from './icon.js';
import { IconButton, type IconButtonProps } from './icon-button.js';

export type ToastVariant = 'default' | 'destructive';

export type ToastProviderProps = ToastPrimitive.ToastProviderProps;
export type ToastViewportProps = ComponentPropsWithRef<typeof ToastPrimitive.Viewport>;
export type ToastProps = ComponentPropsWithRef<typeof ToastPrimitive.Root> & {
  /** Visual style. Default `default`. */
  variant?: ToastVariant | undefined;
};
export type ToastTitleProps = ComponentPropsWithRef<typeof ToastPrimitive.Title>;
export type ToastDescriptionProps = ComponentPropsWithRef<typeof ToastPrimitive.Description>;
export type ToastActionProps = Omit<ButtonBaseProps, 'asChild'> &
  ButtonLook & {
    /** Describes how to perform the action without the toast, for screen readers. Required. */
    altText: string;
  };
export type ToastCloseProps = Omit<
  IconButtonProps,
  'label' | 'asChild' | 'variant' | 'color' | 'material'
> & {
  /** Accessible name. Default `Close`. */
  label?: string | undefined;
};

/**
 * Wrap the app once. Toasts close after `duration` (default 5000 ms) and can be swiped
 * down to dismiss.
 */
export function ToastProvider({
  duration = 5000,
  swipeDirection = 'down',
  ...props
}: ToastProviderProps) {
  return <ToastPrimitive.Provider duration={duration} swipeDirection={swipeDirection} {...props} />;
}

/**
 * Fixed stack at the bottom edge, above the safe area. The only DS part that positions
 * itself, because Radix renders toasts into it. Render it once inside `ToastProvider`.
 */
export function ToastViewport({ className, ...props }: ToastViewportProps) {
  return <ToastPrimitive.Viewport className={cx('ds-toast-viewport', className)} {...props} />;
}

/** One notification. Controlled via `open`/`onOpenChange` or uncontrolled. */
export function Toast({ variant = 'default', className, ...props }: ToastProps) {
  return (
    <ToastPrimitive.Root
      className={cx('ds-toast', `ds-toast--${variant}`, className)}
      {...(variant === 'destructive'
        ? { 'data-ds-color': 'critical', 'data-ds-material': 'origin' }
        : layer)}
      {...props}
    />
  );
}

export function ToastTitle({ className, ...props }: ToastTitleProps) {
  return <ToastPrimitive.Title className={cx('ds-toast-title', className)} {...props} />;
}

export function ToastDescription({ className, ...props }: ToastDescriptionProps) {
  return (
    <ToastPrimitive.Description className={cx('ds-toast-description', className)} {...props} />
  );
}

/** Action button inside a toast (Button, size `sm`). */
export function ToastAction({ altText, className, size = 'sm', ...props }: ToastActionProps) {
  return (
    <ToastPrimitive.Action altText={altText} asChild>
      <Button size={size} className={cx('ds-toast-action', className)} {...props} />
    </ToastPrimitive.Action>
  );
}

/** Close button (ghost IconButton, size `sm`). Uses the named `close` icon; pass children to replace it here. */
export function ToastClose({
  label = 'Close',
  size = 'sm',
  className,
  children,
  ...props
}: ToastCloseProps) {
  return (
    <ToastPrimitive.Close asChild>
      <IconButton
        label={label}
        variant="ghost"
        size={size}
        className={cx('ds-toast-close', className)}
        {...props}
      >
        {children ?? <Icon name="close" />}
      </IconButton>
    </ToastPrimitive.Close>
  );
}
