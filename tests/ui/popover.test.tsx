import { render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Button } from '../../src/ui/button.js';
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
  type PopoverContentProps,
  type PopoverProps,
} from '../../src/ui/popover.js';

type ExampleProps = PopoverContentProps & Pick<PopoverProps, 'defaultOpen' | 'onOpenChange'>;

function Example({ defaultOpen, onOpenChange, ...contentProps }: ExampleProps) {
  return (
    <Popover defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>
        <Button>Options</Button>
      </PopoverTrigger>
      <PopoverContent aria-label="View options" {...contentProps}>
        <PopoverClose>Done</PopoverClose>
      </PopoverContent>
    </Popover>
  );
}

afterEach(() => vi.restoreAllMocks());

describe('Popover', () => {
  it('opens with the keyboard, exposes its state and moves focus inside', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(<Example onOpenChange={onOpenChange} />);
    const trigger = screen.getByRole('button', { name: 'Options' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).toHaveClass('ds-button', 'ds-popover-trigger');
    await user.tab();
    await user.keyboard('{Enter}');
    expect(await screen.findByRole('dialog', { name: 'View options' })).toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(onOpenChange).toHaveBeenLastCalledWith(true);
    await waitFor(() => expect(screen.getByRole('button', { name: 'Done' })).toHaveFocus());
  });

  it.each(['{Escape}', '{Enter}'])('closes with %s and returns focus', async (key) => {
    const user = userEvent.setup();
    render(<Example />);
    const trigger = screen.getByRole('button', { name: 'Options' });
    await user.click(trigger);
    await waitFor(() => expect(screen.getByRole('button', { name: 'Done' })).toHaveFocus());
    await user.keyboard(key); // Enter activates PopoverClose
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();
  });

  it('merges className and passes the placement on', () => {
    render(<Example defaultOpen className="product" side="top" />);
    const surface = screen.getByRole('dialog');
    expect(surface).toHaveClass('ds-popover', 'product');
    expect(surface).toHaveAttribute('data-side', 'top');
  });

  it('reports a missing accessible name in development', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(<Example defaultOpen aria-label={undefined} />);
    expect(error).toHaveBeenCalledWith(expect.stringContaining('PopoverContent'));
  });
});
