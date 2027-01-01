/**
 * External link detection for markup without React (`<a class="ds-link">`), framework-free.
 * Runs in the browser and at build time (e.g. in Astro); `Link` uses the same functions.
 */
export type ExternalLinkAttrs = {
    target?: '_blank';
    rel?: 'noopener noreferrer';
};
/**
 * True for http(s) URLs on another host than `ownOrigin` (e.g. `"https://example.com"`).
 * Without `ownOrigin` every absolute http(s) URL counts as external. Relative paths, anchors,
 * `mailto:` and other schemes are never external.
 */
export declare function isExternal(href: string, ownOrigin?: string): boolean;
/** Attributes that open an external link in a new tab; empty for all other links. */
export declare function externalAttrs(href: string, ownOrigin?: string): ExternalLinkAttrs;
