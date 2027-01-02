import type { ComponentPropsWithRef } from 'react';
export type ButtonVariant = 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';
export type ButtonProps = ComponentPropsWithRef<'button'> & {
    /** Visual style. Default `default`. */
    variant?: ButtonVariant | undefined;
    /** Height and padding. `icon` is square. Default `md`. */
    size?: ButtonSize | undefined;
    /** Render the single child element (e.g. a link) with button styles instead of a `<button>`. */
    asChild?: boolean | undefined;
};
/** Action button. Renders `<button type="button">` unless `type` or `asChild` is given. */
export declare function Button({ variant, size, asChild, className, type, ...props }: ButtonProps): import("react").JSX.Element;
