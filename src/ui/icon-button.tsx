import { cx } from '../lib/cx.js';
import { devError } from '../lib/dev.js';
import { Button, type ButtonBaseProps, type ButtonLook, type ButtonSize } from './button.js';

export type IconButtonSize = Exclude<ButtonSize, 'icon'>;

type IconButtonBaseProps = Omit<ButtonBaseProps, 'size' | 'aria-label'> & {
  /** Accessible name, rendered as `aria-label`. Required because the button shows only an icon. */
  label: string;
  /** Height and width on the shared scale. Default `md`. */
  size?: IconButtonSize | undefined;
};

export type IconButtonProps = IconButtonBaseProps & ButtonLook;

/** Square button that shows only an icon. The icon itself should be `aria-hidden`. */
export function IconButton({ label, size = 'md', className, ...props }: IconButtonProps) {
  if (!label.trim()) devError('IconButton needs a non-empty `label` for its accessible name.');
  return (
    <Button
      size="icon"
      aria-label={label}
      className={cx(`ds-button--${size}`, 'ds-icon-button', className)}
      {...props}
    />
  );
}
