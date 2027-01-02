import { type ComponentPropsWithRef, type ReactNode } from 'react';
export type SegmentedControlItem = {
    value: string;
    label: ReactNode;
    disabled?: boolean | undefined;
};
export type SegmentedControlProps = Omit<ComponentPropsWithRef<'div'>, 'defaultValue' | 'dir' | 'onChange'> & {
    /** Segments, all of equal width. */
    items: SegmentedControlItem[];
    /** Selected value (controlled). */
    value?: string | undefined;
    /** Initially selected value (uncontrolled). */
    defaultValue?: string | undefined;
    /** Called with the newly selected value. A selected segment cannot be deselected. */
    onValueChange?: ((value: string) => void) | undefined;
    /** Accessible name of the group. */
    'aria-label': string;
    disabled?: boolean | undefined;
};
/**
 * Single choice between a few equal-width segments with a sliding indicator
 * (Radix ToggleGroup `type="single"`, exposed as `radiogroup`).
 */
export declare function SegmentedControl({ items, value, defaultValue, onValueChange, className, style, ...props }: SegmentedControlProps): import("react").JSX.Element;
