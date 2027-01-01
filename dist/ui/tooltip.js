import { jsx as _jsx } from "react/jsx-runtime";
import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import { cx } from '../lib/cx.js';
/** Wait time before a tooltip opens on hover, in ms. Focus opens it at once. */
const DELAY_MS = { none: 0, fast: 300, slow: 500 };
/**
 * Short description of the trigger, shown on hover and keyboard focus (Radix Tooltip).
 * Each tooltip brings its own provider, so no app-level setup is needed.
 */
export function Tooltip({ delay = 'none', ...props }) {
    return (_jsx(TooltipPrimitive.Provider, { delayDuration: DELAY_MS[delay], children: _jsx(TooltipPrimitive.Root, { ...props }) }));
}
/** The element the tooltip describes. Use `asChild` to render a DS Button or IconButton. */
export function TooltipTrigger({ className, ...props }) {
    return _jsx(TooltipPrimitive.Trigger, { className: cx('ds-tooltip-trigger', className), ...props });
}
/** Tooltip surface without arrow, rendered in a portal. Placed below the trigger by default. */
export function TooltipContent({ side = 'bottom', sideOffset = 8, collisionPadding = 8, className, ...props }) {
    return (_jsx(TooltipPrimitive.Portal, { children: _jsx(TooltipPrimitive.Content, { side: side, sideOffset: sideOffset, collisionPadding: collisionPadding, className: cx('ds-tooltip', className), ...props }) }));
}
