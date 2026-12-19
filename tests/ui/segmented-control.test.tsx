import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { createRef, useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { SegmentedControl } from '../../src/ui/segmented-control.js';

const items = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
];

describe('SegmentedControl', () => {
  it('renders a named radiogroup with one checked segment and indicator geometry', () => {
    render(
      <SegmentedControl aria-label="Range" items={items} defaultValue="week" className="product" />,
    );
    const group = screen.getByRole('radiogroup', { name: 'Range' });
    expect(group).toHaveClass('ds-segmented-control', 'product');
    expect(screen.getByRole('radio', { name: 'Week' })).toHaveAttribute('aria-checked', 'true');
    expect(group.style.getPropertyValue('--ds-segment-count')).toBe('3');
    expect(group.style.getPropertyValue('--ds-segment-index')).toBe('1');
    expect(group.querySelector('.ds-segmented-control-indicator')).not.toBeNull();
  });

  it('arrow keys move focus, Enter/Space select', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <SegmentedControl
        aria-label="Range"
        items={items}
        defaultValue="day"
        onValueChange={onValueChange}
      />,
    );
    await user.tab();
    expect(screen.getByRole('radio', { name: 'Day' })).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    const week = screen.getByRole('radio', { name: 'Week' });
    expect(week).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(week).toHaveAttribute('aria-checked', 'true');
    await user.keyboard('{ArrowRight} ');
    expect(screen.getByRole('radio', { name: 'Month' })).toHaveAttribute('aria-checked', 'true');
    expect(onValueChange.mock.calls).toEqual([['week'], ['month']]);
    expect(screen.getByRole('radiogroup').style.getPropertyValue('--ds-segment-index')).toBe('2');
  });

  it('does not deselect the selected segment', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <SegmentedControl
        aria-label="Range"
        items={items}
        defaultValue="day"
        onValueChange={onValueChange}
      />,
    );
    const day = screen.getByRole('radio', { name: 'Day' });
    await user.click(day);
    expect(day).toHaveAttribute('aria-checked', 'true');
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('works controlled and forwards the ref', async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLDivElement>();
    function Controlled() {
      const [value, setValue] = useState('day');
      return (
        <>
          <SegmentedControl
            ref={ref}
            aria-label="Range"
            items={items}
            value={value}
            onValueChange={setValue}
          />
          <output>{value}</output>
        </>
      );
    }
    render(<Controlled />);
    expect(ref.current).toBe(screen.getByRole('radiogroup'));
    await user.click(screen.getByRole('radio', { name: 'Month' }));
    expect(screen.getByText('month')).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Month' })).toHaveAttribute('aria-checked', 'true');
  });
});
