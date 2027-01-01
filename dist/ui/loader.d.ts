import type { ComponentPropsWithRef, ReactNode } from 'react';
export type LoaderVariant = 'spinner' | 'dots';
export type LoaderSize = 'sm' | 'md' | 'lg';
type LoaderText = {
    /** Visible text next to the indicator. */
    children?: ReactNode;
    label?: never;
} | {
    /** What is loading, for screen readers only (`role="status"`). */
    label?: string;
    children?: never;
};
export type LoaderProps = LoaderText & Omit<ComponentPropsWithRef<'span'>, 'children'> & {
    /** `spinner` for loading content, `dots` for an answer being written. Default `spinner`. */
    variant?: LoaderVariant;
    /** Fixed size from the icon tokens. Without it the indicator follows the font size (`1em`). */
    size?: LoaderSize;
};
/**
 * Loading indicator in the current text colour. Follows the motion levels.
 * Without `children` and `label` it is decorative, e.g. inside a Button with text.
 */
export declare function Loader({ variant, size, label, className, children, ...props }: LoaderProps): import("react").JSX.Element;
export {};
