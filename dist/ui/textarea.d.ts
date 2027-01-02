import type { ComponentPropsWithRef } from 'react';
export type TextareaProps = ComponentPropsWithRef<'textarea'> & {
    /** Marks the value as invalid: sets `aria-invalid` and the destructive border. */
    invalid?: boolean | undefined;
};
/** Multi-line text field (native `<textarea>`); grows with its content where supported. */
export declare function Textarea({ invalid, className, id, 'aria-describedby': describedBy, 'aria-invalid': ariaInvalid, ...props }: TextareaProps): import("react").JSX.Element;
