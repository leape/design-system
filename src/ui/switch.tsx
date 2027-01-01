import * as SwitchPrimitive from '@radix-ui/react-switch';
import type { ComponentPropsWithRef } from 'react';
import { cx } from '../lib/cx.js';
import { useFieldControl } from '../lib/field.js';

export type SwitchProps = ComponentPropsWithRef<typeof SwitchPrimitive.Root>;

/** On/off switch (Radix Switch, `role="switch"`, state in `aria-checked`). */
export function Switch({ id, 'aria-describedby': describedBy, className, ...props }: SwitchProps) {
  const field = useFieldControl({ id, 'aria-describedby': describedBy });
  return (
    <SwitchPrimitive.Root
      id={field.id}
      aria-describedby={field['aria-describedby']}
      className={cx('ds-switch', className)}
      {...props}
    >
      <SwitchPrimitive.Thumb className="ds-switch-thumb" />
    </SwitchPrimitive.Root>
  );
}
