import { createContext, useContext } from 'react';
import { devError } from './dev.js';

export type FieldContextValue = {
  controlId: string;
  /** Set when the field shows a label */
  labelId?: string | undefined;
  /** Ids of the hint and the error that are shown */
  describedBy?: string | undefined;
  invalid: boolean;
};

/** Connects a form control with the Field around it; `null` outside of a Field. */
export const FieldContext = createContext<FieldContextValue | null>(null);

type ControlProps = {
  id?: string | undefined;
  invalid?: boolean | undefined;
  'aria-describedby'?: string | undefined;
};

/** Merges a control's own props with those of the Field around it. */
export function useFieldControl({
  id,
  invalid,
  'aria-describedby': describedBy,
}: ControlProps): ControlProps & { invalid: boolean } {
  const field = useContext(FieldContext);
  if (field && id !== undefined && id !== field.controlId) {
    devError('Set the `id` of a control inside a Field as `controlId` on the Field.');
  }
  return {
    id: field?.controlId ?? id,
    invalid: invalid ?? field?.invalid ?? false,
    'aria-describedby':
      [describedBy, field?.describedBy].filter((value) => !!value).join(' ') || undefined,
  };
}

type GroupProps = ControlProps & {
  'aria-label'?: string | undefined;
  'aria-labelledby'?: string | undefined;
};

/** Like `useFieldControl`, for groups: a `<label for>` cannot name them, `aria-labelledby` can. */
export function useFieldGroup({
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...props
}: GroupProps) {
  const field = useContext(FieldContext);
  return {
    ...useFieldControl(props),
    'aria-label': label,
    'aria-labelledby': labelledBy ?? (label ? undefined : field?.labelId),
  };
}
