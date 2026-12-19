import { useId } from 'react';
import { Label } from '../../src/ui/label.js';
import { Switch } from '../../src/ui/switch.js';
import { Demo } from '../layout.js';

export default function SwitchPage() {
  const id = useId();
  const states = [
    { key: 'off', label: 'Off', props: {} },
    { key: 'on', label: 'On', props: { defaultChecked: true } },
    { key: 'disabled', label: 'Disabled', props: { disabled: true } },
    { key: 'on-disabled', label: 'On, disabled', props: { defaultChecked: true, disabled: true } },
  ];
  return (
    <Demo title="States">
      {states.map((state) => (
        <div key={state.key} className="pg-inline">
          <Switch id={`${id}-${state.key}`} {...state.props} />
          <Label htmlFor={`${id}-${state.key}`}>{state.label}</Label>
        </div>
      ))}
    </Demo>
  );
}
