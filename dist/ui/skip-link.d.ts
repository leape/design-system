import type { ComponentPropsWithRef } from 'react';
export type SkipLinkProps = ComponentPropsWithRef<'a'> & {
    /** Id of the main content with `#`, e.g. `"#main"`. */
    href: `#${string}`;
};
/**
 * Link to the main content for keyboard users, visible only while it has focus.
 * First element inside `<body>`.
 */
export declare function SkipLink({ className, ...props }: SkipLinkProps): import("react").JSX.Element;
