import { useId } from 'react';
import { Label } from '../../src/ui/label.js';
import { Textarea } from '../../src/ui/textarea.js';
import { Demo } from '../layout.js';

export default function TextareaPage() {
  const id = useId();
  return (
    <Demo title="States">
      <div className="pg-stack">
        <Label htmlFor={`${id}-default`}>Note</Label>
        <Textarea id={`${id}-default`} placeholder="How was your day?" />
      </div>
      <div className="pg-stack">
        <Label htmlFor={`${id}-invalid`}>Note (invalid)</Label>
        <Textarea id={`${id}-invalid`} defaultValue="Too short" invalid />
      </div>
      <div className="pg-stack">
        <Label htmlFor={`${id}-disabled`}>Disabled</Label>
        <Textarea id={`${id}-disabled`} defaultValue="Read only" disabled />
      </div>
    </Demo>
  );
}
