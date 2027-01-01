import { createContext, useContext } from 'react';
import { devError } from './dev.js';
/** Connects a form control with the Field around it; `null` outside of a Field. */
export const FieldContext = createContext(null);
/** Merges a control's own props with those of the Field around it. */
export function useFieldControl({ id, invalid, 'aria-describedby': describedBy, }) {
    const field = useContext(FieldContext);
    if (field && id !== undefined && id !== field.controlId) {
        devError('Set the `id` of a control inside a Field as `controlId` on the Field.');
    }
    return {
        id: field?.controlId ?? id,
        invalid: invalid ?? field?.invalid ?? false,
        'aria-describedby': [describedBy, field?.describedBy].filter((value) => !!value).join(' ') || undefined,
    };
}
/** Like `useFieldControl`, for groups: a `<label for>` cannot name them, `aria-labelledby` can. */
export function useFieldGroup({ 'aria-label': label, 'aria-labelledby': labelledBy, ...props }) {
    const field = useContext(FieldContext);
    return {
        ...useFieldControl(props),
        'aria-label': label,
        'aria-labelledby': labelledBy ?? (label ? undefined : field?.labelId),
    };
}
