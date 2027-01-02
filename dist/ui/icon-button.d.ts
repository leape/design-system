import { type ButtonProps, type ButtonSize } from './button.js';
export type IconButtonSize = Exclude<ButtonSize, 'icon'>;
export type IconButtonProps = Omit<ButtonProps, 'size' | 'aria-label'> & {
    /** Accessible name, rendered as `aria-label`. Required because the button shows only an icon. */
    label: string;
    /** Height and width on the shared scale. Default `md`. */
    size?: IconButtonSize | undefined;
};
/** Square button that shows only an icon. The icon itself should be `aria-hidden`. */
export declare function IconButton({ label, size, className, ...props }: IconButtonProps): import("react").JSX.Element;
