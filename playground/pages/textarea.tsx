import { useId } from 'react';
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
          <Label htmlFor={`${id}-reason`}>Reason</Label>
          <Textarea
            id={`${id}-reason`}
            defaultValue="Too short"
            invalid
            aria-describedby={`${id}-hint`}
          />
          <span id={`${id}-hint`} className="pg-note">
            Use at least 20 characters.
          </span>
        </div>
      </Demo>
    </>
  );
}
