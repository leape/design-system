import type { ComponentPropsWithRef, ReactNode } from 'react';
import { cx } from '../lib/cx.js';
import { devError } from '../lib/dev.js';

export type LoaderVariant = 'spinner' | 'dots';
export type LoaderSize = 'sm' | 'md' | 'lg';

type LoaderText =
  | {
      /** Visible text next to the indicator. */
      children?: ReactNode;
      label?: undefined;
    }
  | {
      /** What is loading, for screen readers only (`role="status"`). */
      label?: string | undefined;
      children?: undefined;
    };

export type LoaderProps = LoaderText &
  Omit<ComponentPropsWithRef<'span'>, 'children'> & {
    /** `spinner` for loading content, `dots` for an answer being written. Default `spinner`. */
    variant?: LoaderVariant | undefined;
    /** Fixed size from the icon tokens. Without it the indicator follows the font size (`1em`). */
    size?: LoaderSize | undefined;
  };

/**
 * Loading indicator in the current text colour. Follows the motion levels.
 * Without `children` and `label` it is decorative, e.g. inside a Button with text.
 */
export function Loader({
  variant = 'spinner',
  size,
  label,
  className,
  children,
  ...props
}: LoaderProps) {
  if (label !== undefined && !label.trim()) {
    devError('Loader `label` must not be empty; omit it for a decorative loader.');
  }
  const hiddenText = label?.trim();
  const a11y = hiddenText ? { role: 'status' } : children ? undefined : { 'aria-hidden': true };
  return (
    <span
      className={cx('ds-loader', `ds-loader--${variant}`, size && `ds-loader--${size}`, className)}
      {...a11y}
      {...props}
    >
      <span className="ds-loader-mark" aria-hidden="true">
        {variant === 'dots' ? (
          <>
            <span className="ds-loader-dot" />
            <span className="ds-loader-dot" />
            <span className="ds-loader-dot" />
          </>
        ) : (
          <span className="ds-loader-ring" />
        )}
      </span>
      {children && <span className="ds-loader-text">{children}</span>}
      {hiddenText && <span className="ds-loader-label">{hiddenText}</span>}
    </span>
  );
}
