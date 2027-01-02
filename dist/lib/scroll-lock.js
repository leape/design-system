import { useEffect } from 'react';
/**
 * Page scroll lock for modal layers, CSP-safe (design.md D5): toggles the class
 * `ds-scroll-locked` on <html> instead of injecting a <style> element.
 * Reference-counted, so several open layers keep the lock until the last one closes.
 */
const LOCKED_CLASS = 'ds-scroll-locked';
let lockCount = 0;
function lock() {
    lockCount += 1;
    if (lockCount === 1)
        document.documentElement.classList.add(LOCKED_CLASS);
}
function unlock() {
    lockCount = Math.max(0, lockCount - 1);
    if (lockCount === 0)
        document.documentElement.classList.remove(LOCKED_CLASS);
}
/** Locks page scrolling while `active` is true. */
export function useScrollLock(active) {
    useEffect(() => {
        if (!active)
            return;
        lock();
        return unlock;
    }, [active]);
}
