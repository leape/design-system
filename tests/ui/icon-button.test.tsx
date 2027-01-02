import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { createRef } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { IconButton } from '../../src/ui/icon-button.js';

const icon = <svg aria-hidden="true" />;

describe('IconButton', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('uses label as accessible name and renders icon size', () => {
    render(<IconButton label="Close">{icon}</IconButton>);
    const button = screen.getByRole('button', { name: 'Close' });
    expect(button).toHaveAttribute('aria-label', 'Close');
    expect(button).toHaveClass('ds-button', 'ds-button--icon', 'ds-button--md', 'ds-icon-button');
  });

  it('takes a height from the shared scale', () => {
    render(
      <IconButton label="Close" size="sm">
        {icon}
      </IconButton>,
    );
    expect(screen.getByRole('button')).toHaveClass('ds-button--icon', 'ds-button--sm');
  });

  it('merges className, passes variant and forwards the ref', () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <IconButton label="Add" variant="primary" className="product" ref={ref}>
        {icon}
      </IconButton>,
    );
    const button = screen.getByRole('button', { name: 'Add' });
    expect(button).toHaveClass('ds-button--primary', 'product');
    expect(ref.current).toBe(button);
  });

  it('reports an empty label in development', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(<IconButton label=" ">{icon}</IconButton>);
    expect(error).toHaveBeenCalledWith(expect.stringContaining('IconButton'));
  });

  it('activates with the keyboard', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <IconButton label="Add" onClick={onClick}>
        {icon}
      </IconButton>,
    );
    await user.tab();
    await user.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
