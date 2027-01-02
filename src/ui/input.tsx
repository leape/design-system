import type { ComponentPropsWithRef } from 'react';
import { cx } from '../lib/cx.js';
import { useFieldControl } from '../lib/field.js';

export type InputProps = ComponentPropsWithRef<'input'> & {
  /** Marks the value as invalid: sets `aria-invalid` and the destructive border. */
  invalid?: boolean | undefined;
};

/** Single-line text field (native `<input>`). */
export function Input({
  invalid,
  className,
  id,
  'aria-describedby': describedBy,
  'aria-invalid': ariaInvalid,
  ...props
}: InputProps) {
  const field = useFieldControl({ id, invalid, 'aria-describedby': describedBy });
  return (
    <input
      className={cx('ds-input', className)}
      id={field.id}
      aria-describedby={field['aria-describedby']}
      aria-invalid={field.invalid ? true : ariaInvalid}
      {...props}
    />
  );
}
