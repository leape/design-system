import type { ComponentPropsWithRef } from 'react';
import { cx } from '../lib/cx.js';

export type InputProps = ComponentPropsWithRef<'input'> & {
  /** Marks the value as invalid: sets `aria-invalid` and the destructive border. */
  invalid?: boolean;
};

/** Single-line text field (native `<input>`). */
export function Input({ invalid, className, 'aria-invalid': ariaInvalid, ...props }: InputProps) {
  return (
    <input
      className={cx('ds-input', className)}
      aria-invalid={invalid ? true : ariaInvalid}
      {...props}
    />
  );
}
