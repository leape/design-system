/**
 * Escape for CSS-only tooltips (`.ds-tooltip` inside `.ds-tooltip-anchor`), framework-free.
 * Escape hides every tooltip that is open by hover or focus until the pointer has left its
 * anchor and focus has moved out of it (WCAG 1.4.13: dismissible without moving the pointer).
 */
const ANCHOR = '.ds-tooltip-anchor';
const DISMISSED = 'data-dismissed';
function isHovered(element) {
    try {
        return element.matches(':hover');
    }
    catch {
        return false;
    }
}
function hasFocus(element) {
    return element.contains(element.ownerDocument.activeElement);
}
function dismiss(anchor) {
    anchor.setAttribute(DISMISSED, '');
    const reset = () => {
        // Open again only once the anchor is neither hovered nor focused
        if (isHovered(anchor) || hasFocus(anchor))
            return;
        anchor.removeAttribute(DISMISSED);
        anchor.removeEventListener('pointerleave', reset);
        anchor.removeEventListener('focusout', onFocusOut);
    };
    // focusout fires before focus lands elsewhere; check once it has moved
    const onFocusOut = () => queueMicrotask(reset);
    anchor.addEventListener('pointerleave', reset);
    anchor.addEventListener('focusout', onFocusOut);
}
/**
 * Enables Escape for CSS-only tooltips in `root` (default: the whole document), including
 * anchors added later. Call once; returns a function that removes the listener.
 */
export function dismissableTooltips(root = document) {
    const target = root instanceof Document ? root : root.ownerDocument;
    const onKeyDown = (event) => {
        if (event.key !== 'Escape')
            return;
        for (const anchor of root.querySelectorAll(ANCHOR)) {
            if (anchor.hasAttribute(DISMISSED))
                continue;
            if (isHovered(anchor) || hasFocus(anchor))
                dismiss(anchor);
        }
    };
    target.addEventListener('keydown', onKeyDown);
    return () => target.removeEventListener('keydown', onKeyDown);
}
