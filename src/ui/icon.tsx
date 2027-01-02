import {
  createContext,
  createElement,
  useContext,
  useMemo,
  type ReactNode,
  type SVGProps,
} from 'react';
import { cx } from '../lib/cx.js';
import { devError } from '../lib/dev.js';
import {
  defaultIcons,
  type IconComponent,
  type IconMap,
  type IconName,
} from '../lib/icon-registry.js';

export type { IconComponent, IconMap, IconName };

export type IconSize = 'sm' | 'md' | 'lg';

const IconContext = createContext<IconMap>({});

export type IconProviderProps = {
  /** Replacements for named design-system icons; unset names keep the Lucide defaults. */
  icons: IconMap;
  children?: ReactNode;
};

/** Replaces named design-system icons for everything below it. Nested providers extend outer ones. */
export function IconProvider({ icons, children }: IconProviderProps) {
  const outer = useContext(IconContext);
  const value = useMemo(() => ({ ...outer, ...icons }), [outer, icons]);
  return <IconContext.Provider value={value}>{children}</IconContext.Provider>;
}

/** The effective component for a named design-system icon (product override or Lucide default). */
export function useIcon(name: IconName): IconComponent {
  const overrides = useContext(IconContext);
  return overrides[name] ?? defaultIcons[name];
}

type IconSource =
  | {
      /** A named design-system icon (overridable via IconProvider). */ name: IconName;
      as?: undefined;
    }
  | {
      /** Any icon component, e.g. from `@leape/design-system/icons`. */ as: IconComponent;
      name?: undefined;
    };

export type IconProps = IconSource &
  Omit<SVGProps<SVGSVGElement>, 'ref'> & {
    /** Fixed size from tokens. Without it the icon takes the size its container sets (default 1em). */
    size?: IconSize | undefined;
    /** Accessible name. Without it the icon is decorative and hidden from assistive technology. */
    label?: string | undefined;
  };

/** Renders an icon with design-system size and stroke tokens and correct accessibility attributes. */
export function Icon({ name, as, size, label, className, ...props }: IconProps) {
  const named = useIcon(name ?? 'check');
  const Component = as ?? named;
  if (label !== undefined && !label.trim()) {
    devError('Icon `label` must not be empty; omit it for a decorative icon.');
  }
  const a11y = label?.trim()
    ? ({ role: 'img', 'aria-label': label } as const)
    : ({ 'aria-hidden': true } as const);
  // createElement: the component is a stable reference (module default or provider value)
  return createElement(Component, {
    className: cx('ds-icon', size && `ds-icon--${size}`, className),
    focusable: 'false',
    ...a11y,
    ...props,
  });
}
