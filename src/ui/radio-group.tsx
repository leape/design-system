import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import { useId, type ComponentPropsWithRef } from 'react';
import { cx } from '../lib/cx.js';

export type RadioGroupProps = ComponentPropsWithRef<typeof RadioGroupPrimitive.Root>;

export type RadioGroupItemProps = ComponentPropsWithRef<typeof RadioGroupPrimitive.Item>;

/** Group of mutually exclusive options (Radix RadioGroup; arrow keys move the selection). */
export function RadioGroup({ className, ...props }: RadioGroupProps) {
  return <RadioGroupPrimitive.Root className={cx('ds-radio-group', className)} {...props} />;
}

/**
 * One option. `children` become its visible label (linked via `id`/`htmlFor`).
 * Without children, give the item an `aria-label` or your own label.
 * `className` and `ref` go to the radio button itself.
 */
export function RadioGroupItem({ className, children, id, ...props }: RadioGroupItemProps) {
  const generatedId = useId();
  const itemId = id ?? generatedId;
  const item = (
    <RadioGroupPrimitive.Item
      id={itemId}
      className={cx('ds-radio-group-item', className)}
      {...props}
    >
      <RadioGroupPrimitive.Indicator className="ds-radio-group-indicator" />
    </RadioGroupPrimitive.Item>
  );
  if (children === undefined || children === null) return item;
  return (
    <div className="ds-radio-group-option">
      {item}
      <label className="ds-radio-group-label" htmlFor={itemId}>
        {children}
      </label>
    </div>
  );
}
