import * as PopoverPrimitive from '@radix-ui/react-popover';
import { type ComponentPropsWithRef } from 'react';
/**
 * `modal` is left out: Radix then locks scrolling with an injected `<style>` element, which a
 * strict CSP blocks. Use Dialog for modal content.
 */
export type PopoverProps = Omit<PopoverPrimitive.PopoverProps, 'modal'> & {
    /**
     * Also opens while the mouse is over the trigger. A click keeps it open, the next click closes
     * it. Touch and keyboard still press the trigger.
     */
    openOnHover?: boolean | undefined;
};
export type PopoverTriggerProps = ComponentPropsWithRef<typeof PopoverPrimitive.Trigger>;
export type PopoverAnchorProps = ComponentPropsWithRef<typeof PopoverPrimitive.Anchor>;
export type PopoverContentProps = ComponentPropsWithRef<typeof PopoverPrimitive.Content>;
export type PopoverCloseProps = ComponentPropsWithRef<typeof PopoverPrimitive.Close>;
/**
 * Non-modal surface next to its trigger, opened on click or tap (Radix Popover).
 * Controlled via `open`/`onOpenChange` or uncontrolled.
 */
export declare function Popover({ openOnHover, ...props }: PopoverProps): import("react").JSX.Element;
/** Toggles the popover. Use `asChild` to render a DS Button or IconButton. */
export declare function PopoverTrigger({ className, onClick, onPointerEnter, onPointerLeave, ...props }: PopoverTriggerProps): import("react").JSX.Element;
/** Optional: positions the popover at this element instead of the trigger. */
export declare function PopoverAnchor(props: PopoverAnchorProps): import("react").JSX.Element;
/**
 * Popover surface without arrow, rendered in a portal. Placed below the trigger by default.
 * Needs `aria-label` or `aria-labelledby`.
 */
export declare function PopoverContent({ side, sideOffset, collisionPadding, className, onOpenAutoFocus, onCloseAutoFocus, onPointerEnter, onPointerLeave, onPointerDownCapture, onFocusCapture, ...props }: PopoverContentProps): import("react").JSX.Element;
/** Closes the popover. Use `asChild` to render a DS Button or IconButton. */
export declare function PopoverClose({ className, ...props }: PopoverCloseProps): import("react").JSX.Element;
