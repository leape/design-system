import * as ToggleGroupPrimitive from '@radix-ui/react-toggle-group';
import { useState, type ComponentPropsWithRef, type CSSProperties, type ReactNode } from 'react';
import { cx } from '../lib/cx.js';

export type SegmentedControlItem = {
  value: string;
  label: ReactNode;
  disabled?: boolean | undefined;
};

export type SegmentedControlProps = Omit<
  ComponentPropsWithRef<'div'>,
  'defaultValue' | 'dir' | 'onChange'
> & {
  /** Segments, all of equal width. */
  items: SegmentedControlItem[];
  /** Selected value (controlled). */
  value?: string | undefined;
  /** Initially selected value (uncontrolled). */
  defaultValue?: string | undefined;
  /** Called with the newly selected value. A selected segment cannot be deselected. */
  onValueChange?: ((value: string) => void) | undefined;
  /** Accessible name of the group. */
  'aria-label': string;
  disabled?: boolean | undefined;
};

/**
 * Single choice between a few equal-width segments with a sliding indicator
 * (Radix ToggleGroup `type="single"`, exposed as `radiogroup`).
 */
export function SegmentedControl({
  items,
  value,
  defaultValue,
  onValueChange,
  className,
  style,
  ...props
}: SegmentedControlProps) {
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const selected = value ?? uncontrolled;
  const index = items.findIndex((item) => item.value === selected);

  function handleValueChange(next: string) {
    // Radix reports '' when the pressed item is pressed again; a segmented control keeps its value.
    if (!next) return;
    if (value === undefined) setUncontrolled(next);
    onValueChange?.(next);
  }

  const geometry = {
    '--ds-segment-count': String(items.length),
    '--ds-segment-index': String(Math.max(index, 0)),
  } as CSSProperties;

  return (
    <ToggleGroupPrimitive.Root
      type="single"
      value={selected ?? ''}
      onValueChange={handleValueChange}
      className={cx('ds-segmented-control', className)}
      style={{ ...style, ...geometry }}
      {...props}
    >
      {index >= 0 && <span className="ds-segmented-control-indicator" aria-hidden="true" />}
      {items.map((item) => (
        <ToggleGroupPrimitive.Item
          key={item.value}
          value={item.value}
          disabled={item.disabled}
          className="ds-segmented-control-item"
        >
          {item.label}
        </ToggleGroupPrimitive.Item>
      ))}
    </ToggleGroupPrimitive.Root>
  );
}
