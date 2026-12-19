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
    <>
      <Demo title="Controlled">
        <div className="pg-stack">
          <SegmentedControl
            aria-label="Range"
            items={range}
            value={value}
            onValueChange={setValue}
          />
          <p className="pg-note">Selected: {value}</p>
        </div>
      </Demo>
      <Demo title="Two segments, uncontrolled">
        <div className="pg-stack">
          <SegmentedControl
            aria-label="View"
            defaultValue="list"
            items={[
              { value: 'list', label: 'List' },
              { value: 'calendar', label: 'Calendar' },
            ]}
          />
        </div>
      </Demo>
      <Demo title="Disabled segment and disabled group">
        <div className="pg-stack">
          <SegmentedControl
            aria-label="Range with disabled segment"
            defaultValue="day"
            items={[...range.slice(0, 2), { value: 'month', label: 'Month', disabled: true }]}
          />
          <SegmentedControl aria-label="Disabled range" defaultValue="day" items={range} disabled />
        </div>
      </Demo>
    </>
  );
}
