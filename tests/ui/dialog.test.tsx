import { render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Button } from '../../src/ui/button.js';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../../src/ui/dialog.js';

const html = document.documentElement;

function Example({ inner = false }: { inner?: boolean }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open</Button>
      </DialogTrigger>
      <DialogContent className="product">
        <DialogHeader>
          <DialogTitle>Delete entry?</DialogTitle>
          <DialogDescription>The entry is removed.</DialogDescription>
        </DialogHeader>
        {inner && (
          <Dialog>
            <DialogTrigger asChild>
              <Button>Open inner</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogTitle>Inner</DialogTitle>
              <DialogDescription>Second layer.</DialogDescription>
            </DialogContent>
          </Dialog>
        )}
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

describe('Dialog', () => {
  it('opens via the trigger as role dialog named by its title, with DS parts', async () => {
    const user = userEvent.setup();
    render(<Example />);
    expect(screen.queryByRole('dialog')).toBeNull();
    await user.click(screen.getByRole('button', { name: 'Open' }));
    const dialog = screen.getByRole('dialog', { name: 'Delete entry?' });
    expect(dialog).toHaveAccessibleDescription('The entry is removed.');
    expect(dialog).toHaveClass('ds-dialog', 'product');
    expect(dialog).toHaveAttribute('data-state', 'open');
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
    const overlay = document.querySelector('.ds-overlay');
    expect(overlay).toHaveAttribute('data-state', 'open');
    expect(overlay).toHaveAttribute('aria-hidden', 'true');
  });

  it('closes with Escape and returns focus to the trigger', async () => {
    const user = userEvent.setup();
    render(<Example />);
    const trigger = screen.getByRole('button', { name: 'Open' });
    await user.click(trigger);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(document.querySelector('.ds-overlay')).toBeNull();
    expect(trigger).toHaveFocus();
  });

  it('locks page scrolling while open and unlocks after closing', async () => {
    const user = userEvent.setup();
    render(<Example />);
    expect(html).not.toHaveClass('ds-scroll-locked');
    await user.click(screen.getByRole('button', { name: 'Open' }));
    expect(html).toHaveClass('ds-scroll-locked');
    await user.click(screen.getByRole('button', { name: 'Cancel' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(html).not.toHaveClass('ds-scroll-locked');
  });

  it('keeps the lock until both of two open dialogs are closed', async () => {
    const user = userEvent.setup();
    render(<Example inner />);
    await user.click(screen.getByRole('button', { name: 'Open' }));
    await user.click(screen.getByRole('button', { name: 'Open inner' }));
    expect(screen.getByRole('dialog', { name: 'Inner' })).toBeInTheDocument();
    expect(html).toHaveClass('ds-scroll-locked');
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog', { name: 'Inner' })).toBeNull());
    expect(screen.getByRole('dialog', { name: 'Delete entry?' })).toBeInTheDocument();
    expect(html).toHaveClass('ds-scroll-locked');
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(html).not.toHaveClass('ds-scroll-locked');
  });

  it('supports controlled open state', async () => {
    const user = userEvent.setup();
    const { rerender } = render(
      <Dialog open>
        <DialogContent>
          <DialogTitle>Controlled</DialogTitle>
          <DialogDescription>Open from props.</DialogDescription>
        </DialogContent>
      </Dialog>,
    );
    expect(screen.getByRole('dialog', { name: 'Controlled' })).toBeInTheDocument();
    // Escape asks to close, but the parent keeps it open
    await user.keyboard('{Escape}');
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    rerender(
      <Dialog open={false}>
        <DialogContent>
          <DialogTitle>Controlled</DialogTitle>
          <DialogDescription>Open from props.</DialogDescription>
        </DialogContent>
      </Dialog>,
    );
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(html).not.toHaveClass('ds-scroll-locked');
  });
});
