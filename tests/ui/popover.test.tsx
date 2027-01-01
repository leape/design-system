import { act, render, screen, waitFor } from '@testing-library/react';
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

describe('Popover openOnHover', () => {
  function HoverExample({ onOpenChange }: Pick<PopoverProps, 'onOpenChange'>) {
    return (
      <>
        <input aria-label="Name" />
        <Popover openOnHover onOpenChange={onOpenChange}>
          <PopoverTrigger>Info</PopoverTrigger>
          <PopoverContent aria-label="Details">Text</PopoverContent>
        </Popover>
      </>
    );
  }
  const surface = () => screen.queryByRole('dialog', { name: 'Details' });
  const pause = (ms: number) => act(() => new Promise((resolve) => setTimeout(resolve, ms)));

  it('opens under the mouse without moving focus and closes after leaving', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(<HoverExample onOpenChange={onOpenChange} />);
    const input = screen.getByRole('textbox');
    await user.click(input);
    await user.hover(screen.getByRole('button'));
    await waitFor(() => expect(surface()).toBeInTheDocument());
    expect(input).toHaveFocus();
    await user.hover(input);
    await waitFor(() => expect(surface()).not.toBeInTheDocument());
    expect(input).toHaveFocus();
    expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
  });

  it('stays open while the mouse is on the surface', async () => {
    const user = userEvent.setup();
    render(<HoverExample />);
    await user.hover(screen.getByRole('button'));
    await user.hover(await screen.findByRole('dialog'));
    await pause(300);
    expect(surface()).toBeInTheDocument();
  });

  it('a click keeps it open and moves focus inside, the next click closes it', async () => {
    const user = userEvent.setup();
    render(<HoverExample />);
    const trigger = screen.getByRole('button');
    await user.hover(trigger);
    await screen.findByRole('dialog');
    await user.click(trigger);
    expect(surface()).toHaveFocus();
    await user.unhover(trigger);
    await pause(300);
    expect(surface()).toBeInTheDocument();
    await user.click(trigger);
    await waitFor(() => expect(surface()).not.toBeInTheDocument());
  });

  it('does not open on keyboard focus alone, only by pressing', async () => {
    const user = userEvent.setup();
    render(<HoverExample />);
    const trigger = screen.getByRole('button');
    act(() => trigger.focus());
    await pause(200);
    expect(surface()).not.toBeInTheDocument();
    await user.keyboard('{Enter}');
    await waitFor(() => expect(surface()).toHaveFocus());
  });
});
