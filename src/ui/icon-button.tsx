import { cx } from '../lib/cx.js';
import { devError } from '../lib/dev.js';
import { Button, type ButtonProps } from './button.js';

export type IconButtonProps = Omit<ButtonProps, 'size' | 'aria-label'> & {
  /** Accessible name, rendered as `aria-label`. Required because the button shows only an icon. */
  label: string;
};

/** Square button that shows only an icon. The icon itself should be `aria-hidden`. */
export function IconButton({ label, className, ...props }: IconButtonProps) {
  if (!label.trim()) devError('IconButton needs a non-empty `label` for its accessible name.');
  return (
    <Button size="icon" aria-label={label} className={cx('ds-icon-button', className)} {...props} />
  );
}
