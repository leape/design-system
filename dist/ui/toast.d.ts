import * as ToastPrimitive from '@radix-ui/react-toast';
import type { ComponentPropsWithRef } from 'react';
import { type ButtonProps } from './button.js';
import { type IconButtonProps } from './icon-button.js';
export type ToastVariant = 'default' | 'destructive';
export type ToastProviderProps = ToastPrimitive.ToastProviderProps;
export type ToastViewportProps = ComponentPropsWithRef<typeof ToastPrimitive.Viewport>;
export type ToastProps = ComponentPropsWithRef<typeof ToastPrimitive.Root> & {
    /** Visual style. Default `default`. */
    variant?: ToastVariant | undefined;
};
export type ToastTitleProps = ComponentPropsWithRef<typeof ToastPrimitive.Title>;
export type ToastDescriptionProps = ComponentPropsWithRef<typeof ToastPrimitive.Description>;
export type ToastActionProps = Omit<ButtonProps, 'asChild'> & {
    /** Describes how to perform the action without the toast, for screen readers. Required. */
    altText: string;
};
export type ToastCloseProps = Omit<IconButtonProps, 'label' | 'asChild'> & {
    /** Accessible name. Default `Close`. */
    label?: string | undefined;
};
/**
 * Wrap the app once. Toasts close after `duration` (default 5000 ms) and can be swiped
 * down to dismiss.
 */
export declare function ToastProvider({ duration, swipeDirection, ...props }: ToastProviderProps): import("react").JSX.Element;
/**
 * Fixed stack at the bottom edge, above the safe area. The only DS part that positions
 * itself, because Radix renders toasts into it. Render it once inside `ToastProvider`.
 */
export declare function ToastViewport({ className, ...props }: ToastViewportProps): import("react").JSX.Element;
/** One notification. Controlled via `open`/`onOpenChange` or uncontrolled. */
export declare function Toast({ variant, className, ...props }: ToastProps): import("react").JSX.Element;
export declare function ToastTitle({ className, ...props }: ToastTitleProps): import("react").JSX.Element;
export declare function ToastDescription({ className, ...props }: ToastDescriptionProps): import("react").JSX.Element;
/** Action button inside a toast (outline Button, size `sm`). */
export declare function ToastAction({ altText, className, variant, size, ...props }: ToastActionProps): import("react").JSX.Element;
/** Close button (ghost IconButton, size `sm`). Uses the named `close` icon; pass children to replace it here. */
export declare function ToastClose({ label, variant, size, className, children, ...props }: ToastCloseProps): import("react").JSX.Element;
