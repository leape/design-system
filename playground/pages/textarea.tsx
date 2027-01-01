import { useId } from 'react';
import { Field } from '../../src/ui/field.js';
import { Label } from '../../src/ui/label.js';
import { Textarea } from '../../src/ui/textarea.js';
import { Demo } from '../layout.js';

export default function TextareaPage() {
  const id = useId();
  return (
    <>
      <Demo title="With a visible label">
        <div className="pg-stack">
          <Label htmlFor={`${id}-note`}>Note</Label>
          <Textarea id={`${id}-note`} defaultValue="A calm day by the sea." />
        </div>
      </Demo>
      <Demo title="With an error message">
        <div className="pg-stack">
          <Field label="Reason" error="Use at least 20 characters.">
            <Textarea defaultValue="Too short" />
          </Field>
        </div>
      </Demo>
    </>
  );
}
