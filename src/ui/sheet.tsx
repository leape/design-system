import * as DialogPrimitive from '@radix-ui/react-dialog';
import type { ComponentPropsWithRef } from 'react';
import { cx } from '../lib/cx.js';
import { layer } from '../lib/layer.js';
import { ModalOverlay, ModalRoot, type ModalRootProps } from '../lib/modal.js';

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
export function Sheet(props: SheetProps) {
  return <ModalRoot {...props} />;
}

/** Opens the sheet. Use `asChild` to render a DS Button. */
export function SheetTrigger({ className, ...props }: SheetTriggerProps) {
  return <DialogPrimitive.Trigger className={cx('ds-sheet-trigger', className)} {...props} />;
}

/** Sheet surface with grab handle and backdrop, rendered in a portal. Needs a `SheetTitle`. */
export function SheetContent({
  side = 'bottom',
  className,
  children,
  ...props
}: SheetContentProps) {
  return (
    <DialogPrimitive.Portal>
      <ModalOverlay />
      <DialogPrimitive.Content
        {...layer}
        className={cx('ds-sheet', `ds-sheet--${side}`, className)}
        {...props}
      >
        <div className="ds-sheet-handle" aria-hidden="true" />
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export function SheetHeader({ className, ...props }: SheetHeaderProps) {
  return <div className={cx('ds-sheet-header', className)} {...props} />;
}

export function SheetFooter({ className, ...props }: SheetFooterProps) {
  return <div className={cx('ds-sheet-footer', className)} {...props} />;
}

/** Accessible name of the sheet (`<h2>`). */
export function SheetTitle({ className, ...props }: SheetTitleProps) {
  return <DialogPrimitive.Title className={cx('ds-sheet-title', className)} {...props} />;
}

/** Accessible description of the sheet (`<p>`). */
export function SheetDescription({ className, ...props }: SheetDescriptionProps) {
  return (
    <DialogPrimitive.Description className={cx('ds-sheet-description', className)} {...props} />
  );
}

/** Closes the sheet. Use `asChild` to render a DS Button or IconButton. */
export function SheetClose({ className, ...props }: SheetCloseProps) {
  return <DialogPrimitive.Close className={cx('ds-sheet-close', className)} {...props} />;
}
