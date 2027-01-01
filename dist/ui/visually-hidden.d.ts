import * as VisuallyHiddenPrimitive from '@radix-ui/react-visually-hidden';
import type { ComponentPropsWithRef } from 'react';
export type VisuallyHiddenProps = ComponentPropsWithRef<typeof VisuallyHiddenPrimitive.Root>;
/** Content for screen readers only (Radix VisuallyHidden). Needs no stylesheet. */
export declare function VisuallyHidden({ className, ...props }: VisuallyHiddenProps): import("react").JSX.Element;
