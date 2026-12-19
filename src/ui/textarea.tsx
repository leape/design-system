import type { ComponentPropsWithRef } from 'react';
import { cx } from '../lib/cx.js';

export type TextareaProps = ComponentPropsWithRef<'textarea'> & {
  /** Marks the value as invalid: sets `aria-invalid` and the destructive border. */
  invalid?: boolean;
};

/** Multi-line text field (native `<textarea>`); grows with its content where supported. */
export function Textarea({
  invalid,
  className,
  'aria-invalid': ariaInvalid,
  ...props
}: TextareaProps) {
  return (
    <textarea
      className={cx('ds-textarea', className)}
      aria-invalid={invalid ? true : ariaInvalid}
      {...props}
    />
  );
}
