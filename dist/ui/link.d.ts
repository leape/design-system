import type { ComponentPropsWithRef } from 'react';
export type LinkProps = ComponentPropsWithRef<'a'> & {
    /** Origin of the product (`"https://example.com"`); absolute URLs on this host stay in the same tab. */
    ownOrigin?: string | undefined;
    /** Screen reader hint for links that open a new tab, in the page language (`"opens in a new tab"`). */
    newTabLabel?: string | undefined;
    /** Arrow after the text: right for internal, up-right for external targets. Default `false`. */
    icon?: boolean | undefined;
    /** Underline colour on hover as HSL channels (`"200 80% 40%"`); sets `--ds-tone` only. */
    tone?: string | undefined;
    /** Render the single child element (e.g. a router link) with link styles instead of an `<a>`. */
    asChild?: boolean | undefined;
};
/**
 * Text link. External targets open in a new tab and say so to screen readers;
 * an explicit `target` wins over the detection.
 */
export declare function Link({ ownOrigin, newTabLabel, icon, tone, asChild, href, target, rel, className, style, children, ...props }: LinkProps): import("react").JSX.Element;
