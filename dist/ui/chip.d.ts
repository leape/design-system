import type { ComponentPropsWithRef } from 'react';
export type ChipAppearance = 'outline' | 'soft' | 'solid';
export type ChipSize = 'xs' | 'sm' | 'md';
export type ChipProps = ComponentPropsWithRef<'button'> & {
    /** Selected (controlled). With one of the three `pressed` props the chip can be selected. */
    pressed?: boolean;
    /** Initially selected (uncontrolled). */
    defaultPressed?: boolean;
    onPressedChange?: (pressed: boolean) => void;
    /** `outline`: border. `soft`: tinted surface. `solid`: filled. Default `outline`. */
    appearance?: ChipAppearance;
    /** Shows a check mark while selected. `solid` always does, as its fill does not change. */
    check?: boolean;
    /** Height on the shared scale. Default `sm`. */
    size?: ChipSize;
    /** Accent colour as HSL channels (`"200 80% 40%"`); sets `--ds-tone` only. */
    tone?: string;
    /** Text colour on the accent surface as HSL channels; sets `--ds-tone-foreground` only. */
    toneForeground?: string;
};
/**
 * Small round button. With `pressed`, `defaultPressed` or `onPressedChange` it is selectable (Radix
 * Toggle, state in `aria-pressed`), otherwise it triggers an action with `onClick`.
 * For a label that is only read, use Badge.
 */
export declare function Chip({ pressed, defaultPressed, onPressedChange, appearance, check, size, tone, toneForeground, className, style, children, ...props }: ChipProps): import("react").JSX.Element;
