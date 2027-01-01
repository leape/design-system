import { useId, useState } from 'react';
import { Checkbox, CheckboxGroup } from '../../src/ui/checkbox.js';
import { Demo } from '../layout.js';

const DAYS = ['Monday', 'Tuesday', 'Wednesday'];

export default function CheckboxPage() {
  const id = useId();
  const [days, setDays] = useState(['Monday']);
  return (
    <>
      <Demo title="Group">
        <CheckboxGroup aria-label="Remind me by">
          <Checkbox defaultChecked>Email</Checkbox>
          <Checkbox>Message</Checkbox>
          <Checkbox disabled>Letter (disabled)</Checkbox>
        </CheckboxGroup>
      </Demo>
      <Demo title="Select all">
        <CheckboxGroup aria-label="Days">
          <Checkbox
            checked={days.length === DAYS.length || (days.length > 0 && 'indeterminate')}
            onCheckedChange={(checked) => setDays(checked === true ? DAYS : [])}
          >
            All days
          </Checkbox>
          {DAYS.map((day) => (
            <Checkbox
              key={day}
              checked={days.includes(day)}
              onCheckedChange={(checked) =>
                setDays(checked === true ? [...days, day] : days.filter((other) => other !== day))
              }
            >
              {day}
            </Checkbox>
          ))}
        </CheckboxGroup>
      </Demo>
      <Demo title="Long label with an error message">
        <div className="pg-stack">
          <Checkbox invalid aria-describedby={`${id}-hint`}>
            I have read the terms and agree that my entries are stored on this device until I delete
            them.
          </Checkbox>
          <span id={`${id}-hint`} className="pg-note">
            Agree to continue.
          </span>
        </div>
      </Demo>
    </>
  );
}
