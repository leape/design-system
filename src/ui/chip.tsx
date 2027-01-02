import { Slot } from '@radix-ui/react-slot';
import * as TogglePrimitive from '@radix-ui/react-toggle';
import { Children, cloneElement, type ComponentPropsWithRef, type ReactElement } from 'react';
import type { ColorName, Material } from '../colors.js';
import { cx } from '../lib/cx.js';
import { devError } from '../lib/dev.js';
import { Icon } from './icon.js';

export type ChipSize = 'xs' | 'sm' | 'md';

export type ChipProps = Omit<ComponentPropsWithRef<'button'>, 'color'> & {
  /** Selected (controlled). With one of the three `pressed` props the chip can be selected. */
  pressed?: boolean | undefined;
  /** Initially selected (uncontrolled). */
  defaultPressed?: boolean | undefined;
  onPressedChange?: ((pressed: boolean) => void) | undefined;
  /** Role or colour, e.g. `primary` or `turquoise`. Without it, the colour of the surroundings. */
  color?: ColorName | undefined;
  /** Surface, see docs/colors.md. Selected chips are filled on every one. Default `outlined`. */
  material?: Material | undefined;
  /** Shows a check mark while selected. `origin` always does, as it is filled without being selected. */
  check?: boolean | undefined;
  /** Height on the shared scale. Default `sm`. */
  size?: ChipSize | undefined;
  /** Render the single child element (a link) as the chip. Not selectable. */
  asChild?: boolean | undefined;
};

/**
 * Small round button. With `pressed`, `defaultPressed` or `onPressedChange` it is selectable (Radix
 * Toggle, state in `aria-pressed`), otherwise it triggers an action with `onClick`,
 * or is a link with `asChild`.
 * For a label that is only read, use Badge.
 */
export function Chip({
  pressed,
  defaultPressed,
  onPressedChange,
  color,
  material = 'outlined',
  check = false,
  size = 'sm',
  asChild = false,
  className,
  children,
  ...props
}: ChipProps) {
  const selectable =
    pressed !== undefined || defaultPressed !== undefined || onPressedChange !== undefined;
  const shared = {
    className: cx('ds-chip', `ds-chip--${size}`, className),
    'data-ds-color': color,
    'data-ds-material': material,
    ...props,
  } as const;

  if (asChild) {
    if (selectable) devError('Chip with `asChild` is a link and cannot be selected.');
    const child = Children.only(children) as ReactElement<ComponentPropsWithRef<'a'>>;
    return (
      <Slot {...shared}>
        {cloneElement(
          child,
          undefined,
          <span className="ds-chip-label">{child.props.children}</span>,
        )}
      </Slot>
    );
  }

  const label = <span className="ds-chip-label">{children}</span>;
  if (!selectable) {
    return (
      <button type="button" {...shared}>
        {label}
      </button>
    );
  }
  return (
    <TogglePrimitive.Root
      type="button"
      pressed={pressed}
      defaultPressed={defaultPressed}
      onPressedChange={onPressedChange}
      {...shared}
    >
      {/* Shown via CSS while selected */}
      {(check || material === 'origin') && <Icon name="check" className="ds-chip-check" />}
      {label}
    </TogglePrimitive.Root>
  );
}
