import * as VisuallyHiddenPrimitive from '@radix-ui/react-visually-hidden';
import type { ComponentPropsWithRef } from 'react';
import { cx } from '../lib/cx.js';

export type VisuallyHiddenProps = ComponentPropsWithRef<typeof VisuallyHiddenPrimitive.Root>;

/** Content for screen readers only (Radix VisuallyHidden). Needs no stylesheet. */
export function VisuallyHidden({ className, ...props }: VisuallyHiddenProps) {
  return (
    <VisuallyHiddenPrimitive.Root className={cx('ds-visually-hidden', className)} {...props} />
  );
}
