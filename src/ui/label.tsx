import * as LabelPrimitive from '@radix-ui/react-label';
import type { ComponentPropsWithRef } from 'react';
import { cx } from '../lib/cx.js';

export type LabelProps = ComponentPropsWithRef<typeof LabelPrimitive.Root>;

/** Text label for a form control (Radix Label; use `htmlFor` or wrap the control). */
export function Label({ className, ...props }: LabelProps) {
  return <LabelPrimitive.Root className={cx('ds-label', className)} {...props} />;
}
