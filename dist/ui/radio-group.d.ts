import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import { type ComponentPropsWithRef } from 'react';
export type RadioGroupProps = ComponentPropsWithRef<typeof RadioGroupPrimitive.Root> & {
    /** Marks the choice as invalid: sets `aria-invalid` and the destructive border. */
    invalid?: boolean | undefined;
};
export type RadioGroupItemProps = ComponentPropsWithRef<typeof RadioGroupPrimitive.Item>;
/** Group of mutually exclusive options (Radix RadioGroup; arrow keys move the selection). */
export declare function RadioGroup({ id, invalid, className, 'aria-describedby': describedBy, 'aria-invalid': ariaInvalid, 'aria-label': label, 'aria-labelledby': labelledBy, ...props }: RadioGroupProps): import("react").JSX.Element;
/**
 * One option. `children` become its visible label (linked via `id`/`htmlFor`).
 * Without children, give the item an `aria-label` or your own label.
 * `className` and `ref` go to the radio button itself.
 */
export declare function RadioGroupItem({ className, children, id, ...props }: RadioGroupItemProps): import("react").JSX.Element;
