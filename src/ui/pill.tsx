import * as TogglePrimitive from '@radix-ui/react-toggle';
import type { ComponentPropsWithRef } from 'react';
import { cx } from '../lib/cx.js';
import { toneStyle } from '../lib/tone.js';
import { Icon } from './icon.js';

export type PillAppearance = 'outline' | 'filled';
export type PillSize = 'sm' | 'md';

export type PillProps = ComponentPropsWithRef<typeof TogglePrimitive.Root> & {
  /** `outline`: border in the accent colour, filled when pressed. `filled`: always filled. Default `outline`. */
  appearance?: PillAppearance;
  /** Default `md` (touch height). */
  size?: PillSize;
  /** Accent colour as HSL channels (`"200 80% 40%"`); sets `--ds-tone` only. */
  tone?: string;
  /** Text colour on the accent surface as HSL channels; sets `--ds-tone-foreground` only. */
  toneForeground?: string;
};

/** Toggle chip with an accent colour (Radix Toggle, state in `aria-pressed`). */
export function Pill({
  appearance = 'outline',
  size = 'md',
  tone,
  toneForeground,
  className,
  style,
  children,
  ...props
}: PillProps) {
  const accent = toneStyle(tone, toneForeground);
  return (
    <TogglePrimitive.Root
      className={cx('ds-pill', `ds-pill--${appearance}`, `ds-pill--${size}`, className)}
      style={accent ? { ...style, ...accent } : style}
      {...props}
    >
      {/* Second selection cue for `filled` (Requirement 6.3); always rendered, shown via CSS */}
      <Icon name="check" className="ds-pill-check" />
      <span className="ds-pill-label">{children}</span>
    </TogglePrimitive.Root>
  );
}
