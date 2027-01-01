import type { ComponentPropsWithRef } from 'react';
import { cx } from '../lib/cx.js';

export type SkipLinkProps = ComponentPropsWithRef<'a'> & {
  /** Id of the main content with `#`, e.g. `"#main"`. */
  href: `#${string}`;
};

/**
 * Link to the main content for keyboard users, visible only while it has focus.
 * First element inside `<body>`.
 */
export function SkipLink({ className, ...props }: SkipLinkProps) {
  return <a className={cx('ds-skip-link', className)} {...props} />;
}
