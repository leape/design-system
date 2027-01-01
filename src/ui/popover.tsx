import * as PopoverPrimitive from '@radix-ui/react-popover';
import type { ComponentPropsWithRef } from 'react';
import { cx } from '../lib/cx.js';
import { devError } from '../lib/dev.js';

/**
 * `modal` is left out: Radix then locks scrolling with an injected `<style>` element, which a
 * strict CSP blocks. Use Dialog for modal content.
 */
export type PopoverProps = Omit<PopoverPrimitive.PopoverProps, 'modal'>;
export type PopoverTriggerProps = ComponentPropsWithRef<typeof PopoverPrimitive.Trigger>;
export type PopoverAnchorProps = ComponentPropsWithRef<typeof PopoverPrimitive.Anchor>;
export type PopoverContentProps = ComponentPropsWithRef<typeof PopoverPrimitive.Content>;
export type PopoverCloseProps = ComponentPropsWithRef<typeof PopoverPrimitive.Close>;

/**
 * Non-modal surface next to its trigger, opened on click or tap (Radix Popover).
 * Controlled via `open`/`onOpenChange` or uncontrolled.
 */
export function Popover(props: PopoverProps) {
  return <PopoverPrimitive.Root {...props} />;
}

/** Toggles the popover. Use `asChild` to render a DS Button or IconButton. */
export function PopoverTrigger({ className, ...props }: PopoverTriggerProps) {
  return <PopoverPrimitive.Trigger className={cx('ds-popover-trigger', className)} {...props} />;
}

/** Optional: positions the popover at this element instead of the trigger. */
export function PopoverAnchor(props: PopoverAnchorProps) {
  return <PopoverPrimitive.Anchor {...props} />;
}

/**
 * Popover surface without arrow, rendered in a portal. Placed below the trigger by default.
 * Needs `aria-label` or `aria-labelledby`.
 */
export function PopoverContent({
  side = 'bottom',
  sideOffset = 8,
  collisionPadding = 8,
  className,
  ...props
}: PopoverContentProps) {
  if (!props['aria-label']?.trim() && !props['aria-labelledby']) {
    devError('PopoverContent needs `aria-label` or `aria-labelledby` as its accessible name.');
  }
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        side={side}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        className={cx('ds-popover', className)}
        {...props}
      />
    </PopoverPrimitive.Portal>
  );
}

/** Closes the popover. Use `asChild` to render a DS Button or IconButton. */
export function PopoverClose({ className, ...props }: PopoverCloseProps) {
  return <PopoverPrimitive.Close className={cx('ds-popover-close', className)} {...props} />;
}
