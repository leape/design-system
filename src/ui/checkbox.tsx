import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { useId, type ComponentPropsWithRef } from 'react';
import { cx } from '../lib/cx.js';
import { devError } from '../lib/dev.js';
import { Icon } from './icon.js';

/** `'indeterminate'`: some, but not all, of the options below are checked. */
export type CheckedState = CheckboxPrimitive.CheckedState;

export type CheckboxProps = Omit<
  ComponentPropsWithRef<typeof CheckboxPrimitive.Root>,
  'asChild'
> & {
  /** Marks the value as invalid: sets `aria-invalid` and the destructive border. */
  invalid?: boolean;
};

export type CheckboxGroupProps = ComponentPropsWithRef<'div'>;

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
  'aria-invalid': ariaInvalid,
  ...props
}: CheckboxProps) {
  const generatedId = useId();
  const boxId = id ?? generatedId;
  const box = (
    <CheckboxPrimitive.Root
      id={boxId}
      className={cx('ds-checkbox', className)}
      aria-invalid={invalid ? true : ariaInvalid}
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

/** Several checkboxes that belong together. Needs `aria-label` or `aria-labelledby`. */
export function CheckboxGroup({ className, ...props }: CheckboxGroupProps) {
  if (!props['aria-label']?.trim() && !props['aria-labelledby']) {
    devError('CheckboxGroup needs `aria-label` or `aria-labelledby` as its accessible name.');
  }
  return <div role="group" className={cx('ds-checkbox-group', className)} {...props} />;
}
