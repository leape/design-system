import type { ComponentPropsWithRef } from 'react';
type SlottableProps<E extends 'div' | 'h3' | 'p'> = ComponentPropsWithRef<E> & {
    /** Render the single child element with this part's styles instead of the default element. */
    asChild?: boolean | undefined;
};
export type CardProps = SlottableProps<'div'>;
export type CardHeaderProps = ComponentPropsWithRef<'div'>;
export type CardTitleProps = SlottableProps<'h3'>;
export type CardDescriptionProps = ComponentPropsWithRef<'p'>;
export type CardContentProps = ComponentPropsWithRef<'div'>;
export type CardFooterProps = ComponentPropsWithRef<'div'>;
/** Surface that groups related content. */
export declare function Card({ asChild, className, ...props }: CardProps): import("react").JSX.Element;
export declare function CardHeader({ className, ...props }: CardHeaderProps): import("react").JSX.Element;
/** Card heading, `<h3>` by default; use `asChild` for another heading level. */
export declare function CardTitle({ asChild, className, ...props }: CardTitleProps): import("react").JSX.Element;
export declare function CardDescription({ className, ...props }: CardDescriptionProps): import("react").JSX.Element;
export declare function CardContent({ className, ...props }: CardContentProps): import("react").JSX.Element;
export declare function CardFooter({ className, ...props }: CardFooterProps): import("react").JSX.Element;
export {};
