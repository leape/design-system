import { useState } from 'react';
import { TabBar, TabBarItem, TabBarList } from '../../src/ui/tab-bar.js';
import { CalendarDays, ChartColumn, House, Settings } from '../../src/icons.js';
import { Icon } from '../../src/ui/icon.js';
import { Demo } from '../layout.js';

const items = [
  { id: 'today', label: 'Today', icon: <Icon as={House} /> },
  { id: 'calendar', label: 'Calendar', icon: <Icon as={CalendarDays} /> },
  { id: 'insights', label: 'Insights', icon: <Icon as={ChartColumn} /> },
  { id: 'settings', label: 'Settings', icon: <Icon as={Settings} /> },
];

function AppFrame() {
  const [active, setActive] = useState('today');
  return (
    // The frame is product layout: the DS TabBar only adds the bottom safe area.
    <div className="pg-device">
      <div className="pg-device-screen">Screen: {active}</div>
      <TabBar aria-label="Main (controlled)" items={items} activeId={active} onSelect={setActive} />
    </div>
  );
}

export default function TabBarPage() {
  return (
    <>
      <Demo title="Controlled, in an app frame">
        <AppFrame />
      </Demo>
      <Demo title="Parts with links (asChild)">
        <div className="pg-device">
          <TabBar aria-label="Main (links)">
            <TabBarList>
              <TabBarItem asChild active icon={<Icon as={House} />}>
                <a href="#tab-bar">Today</a>
              </TabBarItem>
              <TabBarItem asChild icon={<Icon as={CalendarDays} />}>
                <a href="#tab-bar">Calendar</a>
              </TabBarItem>
              <TabBarItem icon={<Icon as={Settings} />} disabled>
                Disabled
              </TabBarItem>
            </TabBarList>
          </TabBar>
        </div>
      </Demo>
    </>
  );
}
