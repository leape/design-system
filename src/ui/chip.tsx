import * as TogglePrimitive from '@radix-ui/react-toggle';
import type { ComponentPropsWithRef } from 'react';
import { cx } from '../lib/cx.js';
import { toneStyle } from '../lib/tone.js';
import { Icon } from './icon.js';

export type ChipAppearance = 'outline' | 'soft' | 'solid';
export type ChipSize = 'xs' | 'sm' | 'md';

export type ChipProps = ComponentPropsWithRef<'button'> & {
  /** Selected (controlled). With one of the three `pressed` props the chip can be selected. */
  pressed?: boolean;
  /** Initially selected (uncontrolled). */
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  /** `outline`: border. `soft`: tinted surface. `solid`: filled. Default `outline`. */
  appearance?: ChipAppearance;
  /** Shows a check mark while selected. `solid` always does, as its fill does not change. */
  check?: boolean;
  /** Height on the shared scale. Default `sm`. */
  size?: ChipSize;
  /** Accent colour as HSL channels (`"200 80% 40%"`); sets `--ds-tone` only. */
  tone?: string;
  /** Text colour on the accent surface as HSL channels; sets `--ds-tone-foreground` only. */
  toneForeground?: string;
};

/**
 * Small round button. With `pressed`, `defaultPressed` or `onPressedChange` it is selectable (Radix
 * Toggle, state in `aria-pressed`), otherwise it triggers an action with `onClick`.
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
  className,
  style,
  children,
  ...props
}: ChipProps) {
  const selectable =
    pressed !== undefined || defaultPressed !== undefined || onPressedChange !== undefined;
  const accent = toneStyle(tone, toneForeground);
  const shared = {
    type: 'button',
    className: cx('ds-chip', `ds-chip--${appearance}`, `ds-chip--${size}`, className),
    style: accent ? { ...style, ...accent } : style,
    ...props,
  } as const;
  const label = <span className="ds-chip-label">{children}</span>;

  if (!selectable) return <button {...shared}>{label}</button>;
  return (
    <TogglePrimitive.Root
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
