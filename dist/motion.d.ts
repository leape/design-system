/** Effective motion level, see styles/tokens/motion.css. */
export type MotionLevel = 'full' | 'reduced' | 'off';
/**
 * Returns the effective motion level.
 *
 * - `data-motion` on `root` (default: `<html>`) wins when it is `full`, `reduced` or `off`.
 * - An unknown `data-motion` value counts as `full`, like the CSS (no rule matches).
 * - Without `data-motion`, `prefers-reduced-motion: reduce` gives `reduced`, otherwise `full`.
 * - Without a DOM (server rendering) the result is `full`.
 */
export declare function motionLevel(root?: HTMLElement): MotionLevel;
/**
 * React hook returning the effective motion level of the document.
 * Re-renders when `data-motion` on `<html>` or the reduced-motion system setting changes.
 */
export declare function useMotionLevel(): MotionLevel;
