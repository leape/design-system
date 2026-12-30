import * as SwitchPrimitive from '@radix-ui/react-switch';
import type { ComponentPropsWithRef } from 'react';
export type SwitchProps = ComponentPropsWithRef<typeof SwitchPrimitive.Root>;
/** On/off switch (Radix Switch, `role="switch"`, state in `aria-checked`). */
export declare function Switch({ className, ...props }: SwitchProps): import("react").JSX.Element;
