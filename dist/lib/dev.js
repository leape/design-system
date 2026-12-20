function isProduction() {
    try {
        return process.env.NODE_ENV === 'production';
    }
    catch {
        // No `process` (unbundled use in the browser): treat as development.
        return false;
    }
}
/** Reports misuse during development. Never throws and is silent in production builds. */
export function devError(message) {
    if (isProduction())
        return;
    console.error(`[@leape/design-system] ${message}`);
}
