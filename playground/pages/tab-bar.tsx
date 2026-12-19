import { useState } from 'react';
import { TabBar, TabBarItem, TabBarList, type TabBarAppearance } from '../../src/ui/tab-bar.js';
import { CalendarIcon, ChartIcon, HomeIcon, SettingsIcon } from '../icons.js';
import { Demo } from '../layout.js';

const items = [
  { id: 'today', label: 'Today', icon: <HomeIcon /> },
  { id: 'calendar', label: 'Calendar', icon: <CalendarIcon /> },
  { id: 'insights', label: 'Insights', icon: <ChartIcon /> },
  { id: 'settings', label: 'Settings', icon: <SettingsIcon /> },
];

function Example({ appearance }: { appearance: TabBarAppearance }) {
  const [active, setActive] = useState('today');
  return (
    // The frame is product layout: the DS TabBar only adds the bottom safe area.
    <div className="pg-device">
      <div className="pg-device-screen">Screen: {active}</div>
      <TabBar
        aria-label={`Main (${appearance})`}
        appearance={appearance}
        items={items}
        activeId={active}
        onSelect={setActive}
      />
    </div>
  );
}

export default function TabBarPage() {
  return (
    <>
      <Demo title='appearance="icon-text"'>
        <Example appearance="icon-text" />
      </Demo>
      <Demo title='appearance="text"'>
        <Example appearance="text" />
      </Demo>
      <Demo title="Parts with links (asChild)">
        <div className="pg-device">
          <TabBar aria-label="Main (links)">
            <TabBarList>
              <TabBarItem asChild active icon={<HomeIcon />}>
                <a href="#tab-bar">Today</a>
              </TabBarItem>
              <TabBarItem asChild icon={<CalendarIcon />}>
                <a href="#tab-bar">Calendar</a>
              </TabBarItem>
              <TabBarItem icon={<SettingsIcon />} disabled>
                Disabled
              </TabBarItem>
            </TabBarList>
          </TabBar>
        </div>
      </Demo>
    </>
  );
}
