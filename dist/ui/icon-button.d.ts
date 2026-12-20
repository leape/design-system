import { type ButtonProps } from './button.js';
export type IconButtonProps = Omit<ButtonProps, 'size' | 'aria-label'> & {
    /** Accessible name, rendered as `aria-label`. Required because the button shows only an icon. */
    label: string;
};
/** Square button that shows only an icon. The icon itself should be `aria-hidden`. */
export declare function IconButton({ label, className, ...props }: IconButtonProps): import("react").JSX.Element;
