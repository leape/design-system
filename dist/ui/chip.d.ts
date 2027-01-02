import { type ComponentPropsWithRef } from 'react';
export type ChipAppearance = 'outline' | 'soft' | 'solid';
export type ChipSize = 'xs' | 'sm' | 'md';
export type ChipProps = ComponentPropsWithRef<'button'> & {
    /** Selected (controlled). With one of the three `pressed` props the chip can be selected. */
    pressed?: boolean | undefined;
    /** Initially selected (uncontrolled). */
    defaultPressed?: boolean | undefined;
    onPressedChange?: ((pressed: boolean) => void) | undefined;
    /** `outline`: border. `soft`: tinted surface. `solid`: filled. Default `outline`. */
    appearance?: ChipAppearance | undefined;
    /** Shows a check mark while selected. `solid` always does, as its fill does not change. */
    check?: boolean | undefined;
    /** Height on the shared scale. Default `sm`. */
    size?: ChipSize | undefined;
    /** Accent colour as HSL channels (`"200 80% 40%"`); sets `--ds-tone` only. */
    tone?: string | undefined;
    /** Text colour on the accent surface as HSL channels; sets `--ds-tone-foreground` only. */
    toneForeground?: string | undefined;
    /** Render the single child element (a link) as the chip. Not selectable. */
    asChild?: boolean | undefined;
};
/**
 * Small round button. With `pressed`, `defaultPressed` or `onPressedChange` it is selectable (Radix
 * Toggle, state in `aria-pressed`), otherwise it triggers an action with `onClick`,
 * or is a link with `asChild`.
 * For a label that is only read, use Badge.
 */
export declare function Chip({ pressed, defaultPressed, onPressedChange, appearance, check, size, tone, toneForeground, asChild, className, style, children, ...props }: ChipProps): import("react").JSX.Element;
