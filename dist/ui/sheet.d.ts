import * as DialogPrimitive from '@radix-ui/react-dialog';
import type { ComponentPropsWithRef } from 'react';
import { type ModalRootProps } from '../lib/modal.js';
export type SheetSide = 'bottom';
export type SheetProps = ModalRootProps;
export type SheetTriggerProps = ComponentPropsWithRef<typeof DialogPrimitive.Trigger>;
export type SheetContentProps = ComponentPropsWithRef<typeof DialogPrimitive.Content> & {
    /** Screen edge the sheet comes from. v0.1 supports `bottom` only. */
    side?: SheetSide | undefined;
};
export type SheetHeaderProps = ComponentPropsWithRef<'div'>;
export type SheetFooterProps = ComponentPropsWithRef<'div'>;
export type SheetTitleProps = ComponentPropsWithRef<typeof DialogPrimitive.Title>;
export type SheetDescriptionProps = ComponentPropsWithRef<typeof DialogPrimitive.Description>;
export type SheetCloseProps = ComponentPropsWithRef<typeof DialogPrimitive.Close>;
/** Modal sheet from the bottom edge (Radix Dialog). Controlled or uncontrolled like Dialog. */
export declare function Sheet(props: SheetProps): import("react").JSX.Element;
/** Opens the sheet. Use `asChild` to render a DS Button. */
export declare function SheetTrigger({ className, ...props }: SheetTriggerProps): import("react").JSX.Element;
/** Sheet surface with grab handle and backdrop, rendered in a portal. Needs a `SheetTitle`. */
export declare function SheetContent({ side, className, children, ...props }: SheetContentProps): import("react").JSX.Element;
export declare function SheetHeader({ className, ...props }: SheetHeaderProps): import("react").JSX.Element;
export declare function SheetFooter({ className, ...props }: SheetFooterProps): import("react").JSX.Element;
/** Accessible name of the sheet (`<h2>`). */
export declare function SheetTitle({ className, ...props }: SheetTitleProps): import("react").JSX.Element;
/** Accessible description of the sheet (`<p>`). */
export declare function SheetDescription({ className, ...props }: SheetDescriptionProps): import("react").JSX.Element;
/** Closes the sheet. Use `asChild` to render a DS Button or IconButton. */
export declare function SheetClose({ className, ...props }: SheetCloseProps): import("react").JSX.Element;
