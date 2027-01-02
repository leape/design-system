import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { useId, type ComponentPropsWithRef } from 'react';
import { cx } from '../lib/cx.js';
import { FieldContext, useFieldControl, useFieldGroup } from '../lib/field.js';
import { devError } from '../lib/dev.js';
import { Icon } from './icon.js';

/** `'indeterminate'`: some, but not all, of the options below are checked. */
export type CheckedState = CheckboxPrimitive.CheckedState;

export type CheckboxProps = Omit<
  ComponentPropsWithRef<typeof CheckboxPrimitive.Root>,
  'asChild'
> & {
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
export function Checkbox({
  invalid,
  className,
  children,
  id,
  'aria-describedby': describedBy,
  'aria-invalid': ariaInvalid,
  ...props
}: CheckboxProps) {
  const generatedId = useId();
  const field = useFieldControl({ id, invalid, 'aria-describedby': describedBy });
  const boxId = field.id ?? generatedId;
  const box = (
    <CheckboxPrimitive.Root
      id={boxId}
      className={cx('ds-checkbox', className)}
      aria-describedby={field['aria-describedby']}
      aria-invalid={field.invalid ? true : ariaInvalid}
      {...props}
    >
      <CheckboxPrimitive.Indicator className="ds-checkbox-indicator">
        {/* Both are rendered; CSS shows the one for the state */}
        <Icon name="check" className="ds-checkbox-check" />
        <Icon name="minus" className="ds-checkbox-minus" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
  if (children === undefined || children === null) return box;
  return (
    <div className="ds-checkbox-option">
      {box}
      <label className="ds-checkbox-label" htmlFor={boxId}>
        {children}
      </label>
    </div>
  );
}

/**
 * Several checkboxes that belong together. Needs a Field with a label around it, `aria-label` or
 * `aria-labelledby`.
 */
export function CheckboxGroup({
  id,
  invalid,
  className,
  children,
  'aria-describedby': describedBy,
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...props
}: CheckboxGroupProps) {
  const { invalid: isInvalid, ...field } = useFieldGroup({
    id,
    invalid,
    'aria-describedby': describedBy,
    'aria-label': label,
    'aria-labelledby': labelledBy,
  });
  if (!label?.trim() && !field['aria-labelledby']) {
    devError(
      'CheckboxGroup needs a Field with a label, `aria-label` or `aria-labelledby` as its name.',
    );
  }
  return (
    <div
      role="group"
      {...field}
      // `aria-invalid` is not allowed on a group
      data-invalid={isInvalid ? '' : undefined}
      className={cx('ds-checkbox-group', className)}
      {...props}
    >
      {/* The field belongs to the group, not to each checkbox */}
      <FieldContext value={null}>{children}</FieldContext>
    </div>
  );
}
