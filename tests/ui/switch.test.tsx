import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Label } from '../../src/ui/label.js';
import { Switch } from '../../src/ui/switch.js';

describe('Switch', () => {
  it('renders role switch named by its label, with thumb part', () => {
    render(
      <>
        <Label htmlFor="sound">Sound</Label>
        <Switch id="sound" className="product" />
      </>,
    );
    const control = screen.getByRole('switch', { name: 'Sound' });
    expect(control).toHaveAttribute('aria-checked', 'false');
    expect(control).toHaveClass('ds-switch', 'product');
    expect(control.querySelector('.ds-switch-thumb')).not.toBeNull();
  });

  it('toggles aria-checked with Space', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(<Switch aria-label="Sound" onCheckedChange={onCheckedChange} />);
    const control = screen.getByRole('switch');
    await user.tab();
    await user.keyboard(' ');
    expect(control).toHaveAttribute('aria-checked', 'true');
    expect(control).toHaveAttribute('data-state', 'checked');
    await user.keyboard(' ');
    expect(control).toHaveAttribute('aria-checked', 'false');
    expect(onCheckedChange).toHaveBeenCalledTimes(2);
  });

  it('forwards the ref and respects disabled', async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLButtonElement>();
    render(<Switch aria-label="Sound" ref={ref} disabled />);
    const control = screen.getByRole('switch');
    expect(ref.current).toBe(control);
    await user.click(control);
    expect(control).toHaveAttribute('aria-checked', 'false');
  });
});
