import * as TogglePrimitive from '@radix-ui/react-toggle';
import type { ComponentPropsWithRef } from 'react';
export type PillAppearance = 'outline' | 'filled';
export type PillSize = 'sm' | 'md';
export type PillProps = ComponentPropsWithRef<typeof TogglePrimitive.Root> & {
    /** `outline`: border in the accent colour, filled when pressed. `filled`: always filled. Default `outline`. */
    appearance?: PillAppearance;
    /** Default `md` (touch height). */
    size?: PillSize;
    /** Accent colour as HSL channels (`"200 80% 40%"`); sets `--ds-tone` only. */
    tone?: string;
    /** Text colour on the accent surface as HSL channels; sets `--ds-tone-foreground` only. */
    toneForeground?: string;
};
/** Toggle chip with an accent colour (Radix Toggle, state in `aria-pressed`). */
export declare function Pill({ appearance, size, tone, toneForeground, className, style, children, ...props }: PillProps): import("react").JSX.Element;
