import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import type { ComponentPropsWithRef } from 'react';
export type TooltipDelay = 'none' | 'fast' | 'slow';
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
export declare function Tooltip({ delay, ...props }: TooltipProps): import("react").JSX.Element;
/** The element the tooltip describes. Use `asChild` to render a DS Button or IconButton. */
export declare function TooltipTrigger({ className, ...props }: TooltipTriggerProps): import("react").JSX.Element;
/** Tooltip surface without arrow, rendered in a portal. Placed below the trigger by default. */
export declare function TooltipContent({ side, sideOffset, collisionPadding, className, ...props }: TooltipContentProps): import("react").JSX.Element;
