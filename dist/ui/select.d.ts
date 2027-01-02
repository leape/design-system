import { type ComponentPropsWithRef } from 'react';
export type SelectProps = Omit<ComponentPropsWithRef<'select'>, 'multiple' | 'size'> & {
    /** Shown while nothing is chosen; cannot be chosen itself. The value is then `''`. */
    placeholder?: string | undefined;
    /** Marks the value as invalid: sets `aria-invalid` and the destructive border. */
    invalid?: boolean | undefined;
};
/**
 * Choice of one option from a list (native `<select>`, children are `<option>` and `<optgroup>`).
 * `className` and `style` go to the surrounding `ds-select`, everything else to the `<select>`.
 *
 * Not built on Radix Select: it injects `<style>` elements, which a strict CSP blocks.
 */
export declare function Select({ placeholder, invalid, className, style, children, id, 'aria-describedby': describedBy, 'aria-invalid': ariaInvalid, ...props }: SelectProps): import("react").JSX.Element;
