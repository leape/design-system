export type FieldContextValue = {
    controlId: string;
    /** Set when the field shows a label */
    labelId?: string;
    /** Ids of the hint and the error that are shown */
    describedBy?: string;
    invalid: boolean;
};
/** Connects a form control with the Field around it; `null` outside of a Field. */
export declare const FieldContext: import("react").Context<FieldContextValue | null>;
type ControlProps = {
    id?: string;
    invalid?: boolean;
    'aria-describedby'?: string;
};
/** Merges a control's own props with those of the Field around it. */
export declare function useFieldControl({ id, invalid, 'aria-describedby': describedBy, }: ControlProps): ControlProps & {
    invalid: boolean;
};
type GroupProps = ControlProps & {
    'aria-label'?: string;
    'aria-labelledby'?: string;
};
/** Like `useFieldControl`, for groups: a `<label for>` cannot name them, `aria-labelledby` can. */
export declare function useFieldGroup({ 'aria-label': label, 'aria-labelledby': labelledBy, ...props }: GroupProps): {
    'aria-label': string | undefined;
    'aria-labelledby': string | undefined;
    id?: string;
    invalid: boolean;
    'aria-describedby'?: string;
};
export {};
