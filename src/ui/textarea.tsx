import type { ComponentPropsWithRef } from 'react';
import { cx } from '../lib/cx.js';
import { useFieldControl } from '../lib/field.js';

export type TextareaProps = ComponentPropsWithRef<'textarea'> & {
  /** Marks the value as invalid: sets `aria-invalid` and the destructive border. */
  invalid?: boolean | undefined;
};

/** Multi-line text field (native `<textarea>`); grows with its content where supported. */
export function Textarea({
  invalid,
  className,
  id,
  'aria-describedby': describedBy,
  'aria-invalid': ariaInvalid,
  ...props
}: TextareaProps) {
  const field = useFieldControl({ id, invalid, 'aria-describedby': describedBy });
  return (
    <textarea
      className={cx('ds-textarea', className)}
      id={field.id}
      aria-describedby={field['aria-describedby']}
      aria-invalid={field.invalid ? true : ariaInvalid}
      {...props}
    />
  );
}
