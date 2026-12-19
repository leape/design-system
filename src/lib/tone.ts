import type { CSSProperties } from 'react';

/** Style object carrying only the accent interface variables. */
export type ToneStyle = CSSProperties & {
  '--ds-tone'?: string;
  '--ds-tone-foreground'?: string;
};

/**
 * Builds the inline style for the accent interface. Values are HSL channels
 * (`"200 80% 40%"`), like every colour token. Sets nothing but `--ds-tone` and
 * `--ds-tone-foreground`; returns `undefined` when neither is given.
 */
export function toneStyle(tone?: string, toneForeground?: string): ToneStyle | undefined {
  if (!tone && !toneForeground) return undefined;
  const style: ToneStyle = {};
  if (tone) style['--ds-tone'] = tone;
  if (toneForeground) style['--ds-tone-foreground'] = toneForeground;
  return style;
}
