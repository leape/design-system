import * as DialogPrimitive from '@radix-ui/react-dialog';
import type { ComponentPropsWithRef } from 'react';
import { cx } from '../lib/cx.js';
import { layer } from '../lib/layer.js';
import { ModalOverlay, ModalRoot, type ModalRootProps } from '../lib/modal.js';

export type DialogProps = ModalRootProps;
export type DialogTriggerProps = ComponentPropsWithRef<typeof DialogPrimitive.Trigger>;
export type DialogContentProps = ComponentPropsWithRef<typeof DialogPrimitive.Content>;
export type DialogHeaderProps = ComponentPropsWithRef<'div'>;
export type DialogFooterProps = ComponentPropsWithRef<'div'>;
export type DialogTitleProps = ComponentPropsWithRef<typeof DialogPrimitive.Title>;
export type DialogDescriptionProps = ComponentPropsWithRef<typeof DialogPrimitive.Description>;
export type DialogCloseProps = ComponentPropsWithRef<typeof DialogPrimitive.Close>;

/** Modal dialog (Radix Dialog). Controlled via `open`/`onOpenChange` or uncontrolled. */
export function Dialog(props: DialogProps) {
  return <ModalRoot {...props} />;
}

/** Opens the dialog. Use `asChild` to render a DS Button. */
export function DialogTrigger({ className, ...props }: DialogTriggerProps) {
  return <DialogPrimitive.Trigger className={cx('ds-dialog-trigger', className)} {...props} />;
}

/** Centred dialog surface with backdrop, rendered in a portal. Needs a `DialogTitle`. */
export function DialogContent({ className, children, ...props }: DialogContentProps) {
  return (
    <DialogPrimitive.Portal>
      <ModalOverlay />
      <DialogPrimitive.Content {...layer} className={cx('ds-dialog', className)} {...props}>
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export function DialogHeader({ className, ...props }: DialogHeaderProps) {
  return <div className={cx('ds-dialog-header', className)} {...props} />;
}

export function DialogFooter({ className, ...props }: DialogFooterProps) {
  return <div className={cx('ds-dialog-footer', className)} {...props} />;
}

/** Accessible name of the dialog (`<h2>`). */
export function DialogTitle({ className, ...props }: DialogTitleProps) {
  return <DialogPrimitive.Title className={cx('ds-dialog-title', className)} {...props} />;
}

/** Accessible description of the dialog (`<p>`). */
export function DialogDescription({ className, ...props }: DialogDescriptionProps) {
  return (
    <DialogPrimitive.Description className={cx('ds-dialog-description', className)} {...props} />
  );
}

/** Closes the dialog. Use `asChild` to render a DS Button or IconButton. */
export function DialogClose({ className, ...props }: DialogCloseProps) {
  return <DialogPrimitive.Close className={cx('ds-dialog-close', className)} {...props} />;
}
