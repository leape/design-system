import { useId } from 'react';
import { Label } from '../../src/ui/label.js';
import { Switch } from '../../src/ui/switch.js';
import { Comparison, Demo } from '../layout.js';

export default function SwitchPage() {
  const id = useId();
  return (
    <>
      <Comparison title="All states">
        <div className="pg-row">
          <Switch aria-label="Off" />
          <Switch aria-label="On" defaultChecked />
          <Switch aria-label="Off, disabled" disabled />
          <Switch aria-label="On, disabled" defaultChecked disabled />
        </div>
      </Comparison>
      <Demo title="With a visible label">
        <div className="pg-inline">
          <Switch id={id} />
          <Label htmlFor={id}>Weekly summary</Label>
        </div>
      </Demo>
    </>
  );
}
