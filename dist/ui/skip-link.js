import { jsx as _jsx } from "react/jsx-runtime";
import { cx } from '../lib/cx.js';
/**
 * Link to the main content for keyboard users, visible only while it has focus.
 * First element inside `<body>`.
 */
export function SkipLink({ className, ...props }) {
    return _jsx("a", { className: cx('ds-skip-link', className), ...props });
}
