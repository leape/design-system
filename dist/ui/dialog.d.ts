import * as DialogPrimitive from '@radix-ui/react-dialog';
import type { ComponentPropsWithRef } from 'react';
import { type ModalRootProps } from '../lib/modal.js';
export type DialogProps = ModalRootProps;
export type DialogTriggerProps = ComponentPropsWithRef<typeof DialogPrimitive.Trigger>;
export type DialogContentProps = ComponentPropsWithRef<typeof DialogPrimitive.Content>;
export type DialogHeaderProps = ComponentPropsWithRef<'div'>;
export type DialogFooterProps = ComponentPropsWithRef<'div'>;
export type DialogTitleProps = ComponentPropsWithRef<typeof DialogPrimitive.Title>;
export type DialogDescriptionProps = ComponentPropsWithRef<typeof DialogPrimitive.Description>;
export type DialogCloseProps = ComponentPropsWithRef<typeof DialogPrimitive.Close>;
/** Modal dialog (Radix Dialog). Controlled via `open`/`onOpenChange` or uncontrolled. */
export declare function Dialog(props: DialogProps): import("react").JSX.Element;
/** Opens the dialog. Use `asChild` to render a DS Button. */
export declare function DialogTrigger({ className, ...props }: DialogTriggerProps): import("react").JSX.Element;
/** Centred dialog surface with backdrop, rendered in a portal. Needs a `DialogTitle`. */
export declare function DialogContent({ className, children, ...props }: DialogContentProps): import("react").JSX.Element;
export declare function DialogHeader({ className, ...props }: DialogHeaderProps): import("react").JSX.Element;
export declare function DialogFooter({ className, ...props }: DialogFooterProps): import("react").JSX.Element;
/** Accessible name of the dialog (`<h2>`). */
export declare function DialogTitle({ className, ...props }: DialogTitleProps): import("react").JSX.Element;
/** Accessible description of the dialog (`<p>`). */
export declare function DialogDescription({ className, ...props }: DialogDescriptionProps): import("react").JSX.Element;
/** Closes the dialog. Use `asChild` to render a DS Button or IconButton. */
export declare function DialogClose({ className, ...props }: DialogCloseProps): import("react").JSX.Element;
