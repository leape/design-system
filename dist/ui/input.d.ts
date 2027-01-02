import type { ComponentPropsWithRef } from 'react';
export type InputProps = ComponentPropsWithRef<'input'> & {
    /** Marks the value as invalid: sets `aria-invalid` and the destructive border. */
    invalid?: boolean | undefined;
};
/** Single-line text field (native `<input>`). */
export declare function Input({ invalid, className, id, 'aria-describedby': describedBy, 'aria-invalid': ariaInvalid, ...props }: InputProps): import("react").JSX.Element;
