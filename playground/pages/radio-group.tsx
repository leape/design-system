import { RadioGroup, RadioGroupItem } from '../../src/ui/radio-group.js';
import { Demo } from '../layout.js';

export default function RadioGroupPage() {
  return (
    <>
      <Demo title="Default">
        <RadioGroup aria-label="Reminder" defaultValue="evening">
          <RadioGroupItem value="morning">Morning</RadioGroupItem>
          <RadioGroupItem value="evening">Evening</RadioGroupItem>
          <RadioGroupItem value="never" disabled>
            Never (disabled)
          </RadioGroupItem>
        </RadioGroup>
      </Demo>
      <Demo title="Disabled group">
        <RadioGroup aria-label="Reminder (disabled)" defaultValue="morning" disabled>
          <RadioGroupItem value="morning">Morning</RadioGroupItem>
          <RadioGroupItem value="evening">Evening</RadioGroupItem>
        </RadioGroup>
      </Demo>
    </>
  );
}
