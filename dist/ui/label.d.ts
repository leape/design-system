import * as LabelPrimitive from '@radix-ui/react-label';
import type { ComponentPropsWithRef } from 'react';
export type LabelProps = ComponentPropsWithRef<typeof LabelPrimitive.Root>;
/** Text label for a form control (Radix Label; use `htmlFor` or wrap the control). */
export declare function Label({ className, ...props }: LabelProps): import("react").JSX.Element;
