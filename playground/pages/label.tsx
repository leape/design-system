import { useId } from 'react';
import { Input } from '../../src/ui/input.js';
import { Label } from '../../src/ui/label.js';
import { Demo } from '../layout.js';

export default function LabelPage() {
  const id = useId();
  return (
    <>
      <Demo title="With htmlFor">
        <div className="pg-stack">
          <Label htmlFor={`${id}-city`}>City</Label>
          <Input id={`${id}-city`} />
        </div>
      </Demo>
      <Demo title="Wrapping the control">
        <Label className="pg-stack">
          Postcode
          <Input inputMode="numeric" />
        </Label>
      </Demo>
    </>
  );
}
