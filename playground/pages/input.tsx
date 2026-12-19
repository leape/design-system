import { useId } from 'react';
import { Input } from '../../src/ui/input.js';
import { Label } from '../../src/ui/label.js';
import { Demo } from '../layout.js';

export default function InputPage() {
  const id = useId();
  return (
    <Demo title="States">
      <div className="pg-stack">
        <Label htmlFor={`${id}-default`}>Name</Label>
        <Input id={`${id}-default`} placeholder="Your name" />
      </div>
      <div className="pg-stack">
        <Label htmlFor={`${id}-value`}>With value</Label>
        <Input id={`${id}-value`} defaultValue="Ada Lovelace" />
      </div>
      <div className="pg-stack">
        <Label htmlFor={`${id}-invalid`}>Email (invalid)</Label>
        <Input
          id={`${id}-invalid`}
          type="email"
          defaultValue="not-an-email"
          invalid
          aria-describedby={`${id}-invalid-hint`}
        />
        <span id={`${id}-invalid-hint`} className="pg-note">
          Enter a valid email address.
        </span>
      </div>
      <div className="pg-stack">
        <Label htmlFor={`${id}-disabled`}>Disabled</Label>
        <Input id={`${id}-disabled`} defaultValue="Read only" disabled />
      </div>
    </Demo>
  );
}
