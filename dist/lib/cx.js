/** Joins class names, skipping empty and falsy values. */
export function cx(...values) {
    return values.filter(Boolean).join(' ');
}
