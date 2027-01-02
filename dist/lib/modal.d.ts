import { type ComponentPropsWithRef, type ReactNode } from 'react';
export type ModalRootProps = {
    /** Controlled open state */
    open?: boolean | undefined;
    /** Initial open state when uncontrolled. Default `false`. */
    defaultOpen?: boolean | undefined;
    onOpenChange?: ((open: boolean) => void) | undefined;
    children?: ReactNode;
};
/** Radix Dialog root (always modal) with the DS scroll lock. */
export declare function ModalRoot({ open: openProp, defaultOpen, onOpenChange, children, }: ModalRootProps): import("react").JSX.Element;
export type ModalOverlayProps = ComponentPropsWithRef<'div'>;
/**
 * Backdrop `<div class="ds-overlay">`. Place it as a direct child of `Dialog.Portal`, so
 * Radix Presence keeps it mounted until its exit animation ends. A tap on it closes the
 * layer (Radix treats it as an outside pointer-down).
 */
export declare function ModalOverlay({ className, ...props }: ModalOverlayProps): import("react").JSX.Element;
