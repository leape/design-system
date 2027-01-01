/**
 * True for http(s) URLs on another host than `ownOrigin` (e.g. `"https://example.com"`).
 * Without `ownOrigin` every absolute http(s) URL counts as external. Relative paths, anchors,
 * `mailto:` and other schemes are never external.
 */
export function isExternal(href, ownOrigin) {
    if (!/^(https?:)?\/\//i.test(href))
        return false;
    try {
        const { host } = new URL(href, 'https://relative.invalid');
        return !ownOrigin || host !== new URL(ownOrigin).host;
    }
    catch {
        // Malformed URL: leave it to the browser
        return false;
    }
}
/** Attributes that open an external link in a new tab; empty for all other links. */
export function externalAttrs(href, ownOrigin) {
    return isExternal(href, ownOrigin) ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}
