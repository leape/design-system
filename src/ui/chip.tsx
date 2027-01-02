import { Slot } from '@radix-ui/react-slot';
import * as TogglePrimitive from '@radix-ui/react-toggle';
import { Children, cloneElement, type ComponentPropsWithRef, type ReactElement } from 'react';
import { cx } from '../lib/cx.js';
import { devError } from '../lib/dev.js';
import { toneStyle } from '../lib/tone.js';
import { Icon } from './icon.js';

export type ChipAppearance = 'outline' | 'soft' | 'solid';
export type ChipSize = 'xs' | 'sm' | 'md';

export type ChipProps = ComponentPropsWithRef<'button'> & {
  /** Selected (controlled). With one of the three `pressed` props the chip can be selected. */
  pressed?: boolean | undefined;
  /** Initially selected (uncontrolled). */
  defaultPressed?: boolean | undefined;
  onPressedChange?: ((pressed: boolean) => void) | undefined;
  /** `outline`: border. `soft`: tinted surface. `solid`: filled. Default `outline`. */
  appearance?: ChipAppearance | undefined;
  /** Shows a check mark while selected. `solid` always does, as its fill does not change. */
  check?: boolean | undefined;
  /** Height on the shared scale. Default `sm`. */
  size?: ChipSize | undefined;
  /** Accent colour as HSL channels (`"200 80% 40%"`); sets `--ds-tone` only. */
  tone?: string | undefined;
  /** Text colour on the accent surface as HSL channels; sets `--ds-tone-foreground` only. */
  toneForeground?: string | undefined;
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
  appearance = 'outline',
  check = false,
  size = 'sm',
  tone,
  toneForeground,
  asChild = false,
  className,
  style,
  children,
  ...props
}: ChipProps) {
  const selectable =
    pressed !== undefined || defaultPressed !== undefined || onPressedChange !== undefined;
  const accent = toneStyle(tone, toneForeground);
  const shared = {
    className: cx('ds-chip', `ds-chip--${appearance}`, `ds-chip--${size}`, className),
    style: accent ? { ...style, ...accent } : style,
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
      {/* Second cue besides colour (Requirement 6.3); shown via CSS while selected */}
      {(check || appearance === 'solid') && <Icon name="check" className="ds-chip-check" />}
      {label}
    </TogglePrimitive.Root>
  );
}
