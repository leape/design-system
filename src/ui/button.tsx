import { Slot } from '@radix-ui/react-slot';
import type { ComponentPropsWithRef } from 'react';
import type { ColorName, Material } from '../colors.js';
import { cx } from '../lib/cx.js';
import { devError } from '../lib/dev.js';

/** Variants with a meaning: the material `origin` in the colour of a role, which only the theme changes. */
const roles = { primary: 'primary', destructive: 'critical' } as const;
/** Variants without a role. `filled` gets its background in CSS, one step away from the surface. */
const materials = { filled: 'outlined', ghost: 'transparent', link: 'transparent' } as const;

type RoleVariant = keyof typeof roles;
type MaterialVariant = keyof typeof materials;

export type ButtonVariant = 'default' | RoleVariant | MaterialVariant;
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

/** What a button looks like. Only `default` takes a material, and a role always has its own colour. */
export type ButtonLook =
  | {
      /** Visual style. Default `default`. */
      variant?: 'default' | undefined;
      /** Role or colour, e.g. `turquoise`. Without it, the colour of the surroundings. */
      color?: ColorName | undefined;
      /** Surface, see docs/colors.md. Default `outlined`. */
      material?: Material | undefined;
    }
  | { variant: MaterialVariant; color?: ColorName | undefined; material?: undefined }
  | { variant: RoleVariant; color?: undefined; material?: undefined };

export type ButtonBaseProps = Omit<ComponentPropsWithRef<'button'>, 'color'> & {
  /** Height and padding. `icon` is square. Default `md`. */
  size?: ButtonSize | undefined;
  /** Render the single child element (e.g. a link) with button styles instead of a `<button>`. */
  asChild?: boolean | undefined;
};

export type ButtonProps = ButtonBaseProps & ButtonLook;

/** Action button. Renders `<button type="button">` unless `type` or `asChild` is given. */
export function Button({
  variant = 'default',
  color,
  material,
  size = 'md',
  asChild = false,
  className,
  type,
  ...props
}: ButtonProps) {
  const role = variant in roles ? roles[variant as RoleVariant] : undefined;
  if (role && color)
    devError(`Button: \`${variant}\` has the colour of its role, set it in the theme.`);
  if (variant !== 'default' && material) devError('Button: only `default` takes a `material`.');
  const shared = {
    className: cx('ds-button', `ds-button--${variant}`, `ds-button--${size}`, className),
    'data-ds-color': role ?? color,
    'data-ds-material':
      variant === 'default'
        ? (material ?? 'outlined')
        : role
          ? 'origin'
          : materials[variant as MaterialVariant],
    ...props,
  };
  if (asChild) return <Slot {...shared} />;
  return <button type={type ?? 'button'} {...shared} />;
}
