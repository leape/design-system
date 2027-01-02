import { useState } from 'react';
import { Checkbox, CheckboxGroup } from '../../src/ui/checkbox.js';
import { Button } from '../../src/ui/button.js';
import { Field } from '../../src/ui/field.js';
import { Input } from '../../src/ui/input.js';
import { RadioGroup, RadioGroupItem } from '../../src/ui/radio-group.js';
import { Select } from '../../src/ui/select.js';
import { Demo } from '../layout.js';

export default function FieldPage() {
  const [error, setError] = useState('');
  return (
    <>
      <Demo title="Error after checking">
        <form
          className="pg-form"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            const input = event.currentTarget.elements.namedItem('name') as HTMLInputElement;
            setError(input.value.trim() ? '' : 'Enter a name.');
            if (!input.value.trim()) input.focus();
          }}
        >
          <Field label="Name" hint="Shown to everyone in the list." error={error}>
            <Input name="name" />
          </Field>
          <Button variant="primary" type="submit">
            Save
          </Button>
        </form>
      </Demo>
      <Demo title="With a select">
        <div className="pg-stack">
          <Field label="Language" hint="Applies after a restart.">
            <Select defaultValue="en">
              <option value="en">English</option>
              <option value="de">German</option>
            </Select>
          </Field>
        </div>
      </Demo>
      <Demo title="With groups">
        <Field group label="Reminder" hint="You can change this any time.">
          <RadioGroup defaultValue="evening">
            <RadioGroupItem value="morning">Morning</RadioGroupItem>
            <RadioGroupItem value="evening">Evening</RadioGroupItem>
          </RadioGroup>
        </Field>
        <Field group label="Remind me by" error="Choose at least one way.">
          <CheckboxGroup>
            <Checkbox>Email</Checkbox>
            <Checkbox>Message</Checkbox>
          </CheckboxGroup>
        </Field>
      </Demo>
    </>
  );
}
