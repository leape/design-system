/**
 * Enables Escape for CSS-only tooltips in `root` (default: the whole document), including
 * anchors added later. Call once; returns a function that removes the listener.
 */
export declare function dismissableTooltips(root?: Document | HTMLElement): () => void;
