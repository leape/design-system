import { type ReactNode, type SVGProps } from 'react';
import { type IconComponent, type IconMap, type IconName } from '../lib/icon-registry.js';
export type { IconComponent, IconMap, IconName };
export type IconSize = 'sm' | 'md' | 'lg';
export type IconProviderProps = {
    /** Replacements for named design-system icons; unset names keep the Lucide defaults. */
    icons: IconMap;
    children?: ReactNode;
};
/** Replaces named design-system icons for everything below it. Nested providers extend outer ones. */
export declare function IconProvider({ icons, children }: IconProviderProps): import("react").JSX.Element;
/** The effective component for a named design-system icon (product override or Lucide default). */
export declare function useIcon(name: IconName): IconComponent;
type IconSource = {
    /** A named design-system icon (overridable via IconProvider). */ name: IconName;
    as?: undefined;
} | {
    /** Any icon component, e.g. from `@leape/design-system/icons`. */ as: IconComponent;
    name?: undefined;
};
export type IconProps = IconSource & Omit<SVGProps<SVGSVGElement>, 'ref'> & {
    /** Fixed size from tokens. Without it the icon takes the size its container sets (default 1em). */
    size?: IconSize | undefined;
    /** Accessible name. Without it the icon is decorative and hidden from assistive technology. */
    label?: string | undefined;
};
/** Renders an icon with design-system size and stroke tokens and correct accessibility attributes. */
export declare function Icon({ name, as, size, label, className, ...props }: IconProps): import("react").ReactElement<SVGProps<SVGSVGElement>, string | import("react").JSXElementConstructor<any>>;
