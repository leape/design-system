import { useId } from 'react';
import { Field } from '../../src/ui/field.js';
import { Input } from '../../src/ui/input.js';
import { Label } from '../../src/ui/label.js';
import { Demo } from '../layout.js';

export default function InputPage() {
  const id = useId();
  return (
    <>
      <Demo title="With a visible label">
        <div className="pg-stack">
          <Label htmlFor={`${id}-name`}>Name</Label>
          <Input id={`${id}-name`} defaultValue="Ada Lovelace" />
        </div>
      </Demo>
      <Demo title="With an error message">
        <div className="pg-stack">
          <Field label="Email" error="Enter a valid email address.">
            <Input type="email" defaultValue="not-an-email" />
          </Field>
        </div>
      </Demo>
    </>
  );
}
