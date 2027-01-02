import type { ComponentType, SVGProps } from 'react';
/** Any icon component that accepts SVG props (Lucide icons, own SVG components, other sets). */
export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;
/**
 * Icons the design system's own components use. Components refer to them only by name,
 * so a product can replace them through `IconProvider`.
 * Adding a name: add it here with its Lucide default and document it in docs/components/icon.md.
 */
export declare const defaultIcons: {
    check: import("lucide-react").LucideIcon;
    minus: import("lucide-react").LucideIcon;
    close: import("lucide-react").LucideIcon;
    error: import("lucide-react").LucideIcon;
    chevronDown: import("lucide-react").LucideIcon;
    chevronLeft: import("lucide-react").LucideIcon;
    chevronRight: import("lucide-react").LucideIcon;
    arrowRight: import("lucide-react").LucideIcon;
    arrowUpRight: import("lucide-react").LucideIcon;
};
export type IconName = keyof typeof defaultIcons;
export type IconMap = Partial<Record<IconName, IconComponent>>;
