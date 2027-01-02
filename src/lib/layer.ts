/**
 * Layers above the page (Dialog, Sheet, Popover, Tooltip, Toast) have a surface of their own. They
 * do not take the colour of the area that opened them, wherever they are in the DOM.
 */
export const layer = { 'data-ds-color': 'neutral', 'data-ds-material': 'filled-1' } as const;
