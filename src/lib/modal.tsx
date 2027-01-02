import * as DialogPrimitive from '@radix-ui/react-dialog';
import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ComponentPropsWithRef,
  type ReactNode,
} from 'react';
import { cx } from './cx.js';
import { useScrollLock } from './scroll-lock.js';

/**
 * Shared modal layer for Dialog and Sheet (design.md D5).
 * Radix `Dialog.Overlay` is never rendered: its scroll lock injects a <style> element,
 * which a strict CSP blocks. ModalRoot locks scrolling via `useScrollLock` instead and
 * ModalOverlay renders the backdrop.
 */
const ModalOpenContext = createContext(false);

export type ModalRootProps = {
  /** Controlled open state */
  open?: boolean | undefined;
  /** Initial open state when uncontrolled. Default `false`. */
  defaultOpen?: boolean | undefined;
  onOpenChange?: ((open: boolean) => void) | undefined;
  children?: ReactNode;
};

/** Radix Dialog root (always modal) with the DS scroll lock. */
export function ModalRoot({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  children,
}: ModalRootProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const controlled = openProp !== undefined;
  const open = controlled ? openProp : uncontrolledOpen;
  const handleOpenChange = useCallback(
    (next: boolean) => {
      if (!controlled) setUncontrolledOpen(next);
      onOpenChange?.(next);
    },
    [controlled, onOpenChange],
  );
  useScrollLock(open);
  return (
    <ModalOpenContext value={open}>
      <DialogPrimitive.Root open={open} onOpenChange={handleOpenChange}>
        {children}
      </DialogPrimitive.Root>
    </ModalOpenContext>
  );
}

export type ModalOverlayProps = ComponentPropsWithRef<'div'>;

/**
 * Backdrop `<div class="ds-overlay">`. Place it as a direct child of `Dialog.Portal`, so
 * Radix Presence keeps it mounted until its exit animation ends. A tap on it closes the
 * layer (Radix treats it as an outside pointer-down).
 */
export function ModalOverlay({ className, ...props }: ModalOverlayProps) {
  const open = useContext(ModalOpenContext);
  return (
    <div
      aria-hidden="true"
      {...props}
      className={cx('ds-overlay', className)}
      data-state={open ? 'open' : 'closed'}
    />
  );
}
