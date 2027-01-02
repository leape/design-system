import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { type ComponentPropsWithRef } from 'react';
/** `'indeterminate'`: some, but not all, of the options below are checked. */
export type CheckedState = CheckboxPrimitive.CheckedState;
export type CheckboxProps = Omit<ComponentPropsWithRef<typeof CheckboxPrimitive.Root>, 'asChild'> & {
    /** Marks the value as invalid: sets `aria-invalid` and the destructive border. */
    invalid?: boolean | undefined;
};
export type CheckboxGroupProps = ComponentPropsWithRef<'div'> & {
    /** Gives all checkboxes the destructive border. */
    invalid?: boolean | undefined;
};
/**
 * Checkbox (Radix Checkbox). `children` become its visible label (linked via `id`/`htmlFor`).
 * Without children, give it an `aria-label` or your own label.
 * `className` and `ref` go to the checkbox itself.
 */
export declare function Checkbox({ invalid, className, children, id, 'aria-describedby': describedBy, 'aria-invalid': ariaInvalid, ...props }: CheckboxProps): import("react").JSX.Element;
/**
 * Several checkboxes that belong together. Needs a Field with a label around it, `aria-label` or
 * `aria-labelledby`.
 */
export declare function CheckboxGroup({ id, invalid, className, children, 'aria-describedby': describedBy, 'aria-label': label, 'aria-labelledby': labelledBy, ...props }: CheckboxGroupProps): import("react").JSX.Element;
