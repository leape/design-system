import type { ComponentPropsWithRef } from 'react';
export type BadgeAppearance = 'outline' | 'soft' | 'solid';
export type BadgeSize = 'xs' | 'sm' | 'md';
export type BadgeProps = ComponentPropsWithRef<'span'> & {
    /** `outline`: border. `soft`: tinted surface. `solid`: filled. Default `soft`. */
    appearance?: BadgeAppearance | undefined;
    /** Height on the shared scale. Default `xs`. */
    size?: BadgeSize | undefined;
    /** Number in a circle at the start; without children the badge is only the circle. */
    number?: number | string | undefined;
    /** Accent colour as HSL channels (`"200 80% 40%"`); sets `--ds-tone` only. */
    tone?: string | undefined;
    /** Text colour on the accent surface as HSL channels; sets `--ds-tone-foreground` only. */
    toneForeground?: string | undefined;
};
/** Static label, only read. For something to press, use Chip. */
export declare function Badge({ appearance, size, number, tone, toneForeground, className, style, children, ...props }: BadgeProps): import("react").JSX.Element;
