import { useState } from 'react';
import { SegmentedControl } from '../../src/ui/segmented-control.js';
import { Demo } from '../layout.js';

const range = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
];

export default function SegmentedControlPage() {
  const [value, setValue] = useState('week');
  return (
    <Demo title="Controlled">
      <div className="pg-stack">
        <SegmentedControl aria-label="Range" items={range} value={value} onValueChange={setValue} />
        <p className="pg-note">Selected: {value}</p>
      </div>
    </Demo>
  );
}
