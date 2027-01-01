import { useSyncExternalStore } from 'react';
const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';
const LEVELS = ['full', 'reduced', 'off'];
function isMotionLevel(value) {
    return LEVELS.includes(value);
}
function prefersReducedMotion() {
    return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia(REDUCED_QUERY).matches
        : false;
}
/**
 * Returns the effective motion level.
 *
 * - `data-motion` on `root` (default: `<html>`) wins when it is `full`, `reduced` or `off`.
 * - An unknown `data-motion` value counts as `full`, like the CSS (no rule matches).
 * - Without `data-motion`, `prefers-reduced-motion: reduce` gives `reduced`, otherwise `full`.
 * - Without a DOM (server rendering) the result is `full`.
 */
export function motionLevel(root) {
    if (typeof document === 'undefined')
        return 'full';
    const element = root ?? document.documentElement;
    const attribute = element.getAttribute('data-motion');
    if (attribute !== null)
        return isMotionLevel(attribute) ? attribute : 'full';
    return prefersReducedMotion() ? 'reduced' : 'full';
}
function subscribe(onChange) {
    if (typeof document === 'undefined')
        return () => { };
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-motion'],
    });
    const media = typeof window.matchMedia === 'function' ? window.matchMedia(REDUCED_QUERY) : undefined;
    media?.addEventListener('change', onChange);
    return () => {
        observer.disconnect();
        media?.removeEventListener('change', onChange);
    };
}
function getServerSnapshot() {
    return 'full';
}
/**
 * React hook returning the effective motion level of the document.
 * Re-renders when `data-motion` on `<html>` or the reduced-motion system setting changes.
 */
export function useMotionLevel() {
    return useSyncExternalStore(subscribe, () => motionLevel(), getServerSnapshot);
}
