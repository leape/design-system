import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { createRef, type ComponentPropsWithRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { TabBar, TabBarItem, TabBarList } from '../../src/ui/tab-bar.js';

const items = [
  { id: 'today', label: 'Today', icon: <svg data-testid="icon-today" /> },
  { id: 'history', label: 'History' },
  { id: 'settings', label: 'Settings', href: '#settings' },
];

describe('TabBar', () => {
  it('renders a named nav with a list and marks the active entry', () => {
    render(<TabBar aria-label="Main" items={items} activeId="history" className="product" />);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(nav).toHaveClass('ds-tab-bar', 'ds-tab-bar--icon-text', 'product');
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    expect(screen.getByRole('button', { name: 'History' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('button', { name: 'Today' })).not.toHaveAttribute('aria-current');
    expect(screen.getByRole('link', { name: 'Settings' })).toHaveAttribute('href', '#settings');
    expect(screen.getByTestId('icon-today').parentElement).toHaveAttribute('aria-hidden', 'true');
  });

  it('omits icons with appearance="text"', () => {
    render(<TabBar aria-label="Main" items={items} appearance="text" />);
    expect(screen.getByRole('navigation')).toHaveClass('ds-tab-bar--text');
    expect(screen.queryByTestId('icon-today')).toBeNull();
  });

  it('calls onSelect on click and Enter', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<TabBar aria-label="Main" items={items} activeId="today" onSelect={onSelect} />);
    await user.click(screen.getByRole('button', { name: 'History' }));
    expect(onSelect).toHaveBeenLastCalledWith('history');
    screen.getByRole('button', { name: 'Today' }).focus();
    await user.keyboard('{Enter}');
    expect(onSelect).toHaveBeenLastCalledWith('today');
    screen.getByRole('link', { name: 'Settings' }).focus();
    await user.keyboard('{Enter}');
    expect(onSelect).toHaveBeenLastCalledWith('settings');
  });

  it('renders a custom link component with asChild', () => {
    function RouterLink({ to, ...props }: ComponentPropsWithRef<'a'> & { to: string }) {
      return <a href={to} data-router="" {...props} />;
    }
    const ref = createRef<HTMLButtonElement>();
    render(
      <TabBar aria-label="Main">
        <TabBarList>
          <TabBarItem active asChild icon={<svg data-testid="icon" />}>
            <RouterLink to="/today">Today</RouterLink>
          </TabBarItem>
          <TabBarItem ref={ref}>History</TabBarItem>
        </TabBarList>
      </TabBar>,
    );
    const link = screen.getByRole('link', { name: 'Today' });
    expect(link).toHaveAttribute('href', '/today');
    expect(link).toHaveAttribute('data-router');
    expect(link).toHaveAttribute('aria-current', 'page');
    expect(link).toHaveClass('ds-tab-bar-action');
    expect(link).toContainElement(screen.getByTestId('icon'));
    expect(ref.current).toBe(screen.getByRole('button', { name: 'History' }));
  });
});
