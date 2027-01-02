import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import type { ComponentPropsWithRef } from 'react';
import { cx } from '../lib/cx.js';
import { layer } from '../lib/layer.js';

export type TooltipDelay = 'none' | 'fast' | 'slow';

/** Wait time before a tooltip opens on hover, in ms. Focus opens it at once. */
const DELAY_MS: Record<TooltipDelay, number> = { none: 0, fast: 300, slow: 500 };

export type TooltipProps = Omit<TooltipPrimitive.TooltipProps, 'delayDuration'> & {
  /** Wait before opening on hover: `none` (0 ms), `fast` (300 ms), `slow` (500 ms). Default `none`. */
  delay?: TooltipDelay | undefined;
};
export type TooltipTriggerProps = ComponentPropsWithRef<typeof TooltipPrimitive.Trigger>;
export type TooltipContentProps = ComponentPropsWithRef<typeof TooltipPrimitive.Content>;

/**
 * Short description of the trigger, shown on hover and keyboard focus (Radix Tooltip).
 * Each tooltip brings its own provider, so no app-level setup is needed.
 */
export function Tooltip({ delay = 'none', ...props }: TooltipProps) {
  return (
    <TooltipPrimitive.Provider delayDuration={DELAY_MS[delay]}>
      <TooltipPrimitive.Root {...props} />
    </TooltipPrimitive.Provider>
  );
}

/** The element the tooltip describes. Use `asChild` to render a DS Button or IconButton. */
export function TooltipTrigger({ className, ...props }: TooltipTriggerProps) {
  return <TooltipPrimitive.Trigger className={cx('ds-tooltip-trigger', className)} {...props} />;
}

/** Tooltip surface without arrow, rendered in a portal. Placed below the trigger by default. */
export function TooltipContent({
  side = 'bottom',
  sideOffset = 8,
  collisionPadding = 8,
  className,
  ...props
}: TooltipContentProps) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        side={side}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        {...layer}
        className={cx('ds-tooltip', className)}
        {...props}
      />
    </TooltipPrimitive.Portal>
  );
}
