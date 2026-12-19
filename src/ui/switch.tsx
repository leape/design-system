import * as SwitchPrimitive from '@radix-ui/react-switch';
import type { ComponentPropsWithRef } from 'react';
import { cx } from '../lib/cx.js';

export type SwitchProps = ComponentPropsWithRef<typeof SwitchPrimitive.Root>;

/** On/off switch (Radix Switch, `role="switch"`, state in `aria-checked`). */
export function Switch({ className, ...props }: SwitchProps) {
  return (
    <SwitchPrimitive.Root className={cx('ds-switch', className)} {...props}>
      <SwitchPrimitive.Thumb className="ds-switch-thumb" />
    </SwitchPrimitive.Root>
  );
}
