import * as ToastPrimitive from '@radix-ui/react-toast';
import type { ComponentPropsWithRef } from 'react';
import { cx } from '../lib/cx.js';
import { Button, type ButtonProps } from './button.js';
import { IconButton, type IconButtonProps } from './icon-button.js';

export type ToastVariant = 'default' | 'destructive';

export type ToastProviderProps = ToastPrimitive.ToastProviderProps;
export type ToastViewportProps = ComponentPropsWithRef<typeof ToastPrimitive.Viewport>;
export type ToastProps = ComponentPropsWithRef<typeof ToastPrimitive.Root> & {
  /** Visual style. Default `default`. */
  variant?: ToastVariant;
};
export type ToastTitleProps = ComponentPropsWithRef<typeof ToastPrimitive.Title>;
export type ToastDescriptionProps = ComponentPropsWithRef<typeof ToastPrimitive.Description>;
export type ToastActionProps = Omit<ButtonProps, 'asChild'> & {
  /** Describes how to perform the action without the toast, for screen readers. Required. */
  altText: string;
};
export type ToastCloseProps = Omit<IconButtonProps, 'label' | 'asChild'> & {
  /** Accessible name. Default `Close`. */
  label?: string;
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
    <ToastPrimitive.Root className={cx('ds-toast', `ds-toast--${variant}`, className)} {...props} />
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

/** Action button inside a toast (outline Button, size `sm`). */
export function ToastAction({
  altText,
  className,
  variant = 'outline',
  size = 'sm',
  ...props
}: ToastActionProps) {
  return (
    <ToastPrimitive.Action altText={altText} asChild>
      <Button
        variant={variant}
        size={size}
        className={cx('ds-toast-action', className)}
        {...props}
      />
    </ToastPrimitive.Action>
  );
}

/** Close button (ghost IconButton). Pass an icon as children to replace the default cross. */
export function ToastClose({
  label = 'Close',
  variant = 'ghost',
  className,
  children,
  ...props
}: ToastCloseProps) {
  return (
    <ToastPrimitive.Close asChild>
      <IconButton
        label={label}
        variant={variant}
        className={cx('ds-toast-close', className)}
        {...props}
      >
        {children ?? (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        )}
      </IconButton>
    </ToastPrimitive.Close>
  );
}
