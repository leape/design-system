/**
 * Enables hover for the marked buttons in `root` (default: the whole document), including buttons
 * added later. Call once; returns a function that removes the listeners. Does nothing in browsers
 * that cannot place the popover next to its button; there it opens on click only.
 */
export declare function hoverPopovers(root?: Document | HTMLElement): () => void;
