import { render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Button } from '../../src/ui/button.js';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '../../src/ui/sheet.js';

const html = document.documentElement;

function Example() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button>Open sheet</Button>
      </SheetTrigger>
      <SheetContent className="product">
        <SheetHeader>
          <SheetTitle>Sort entries</SheetTitle>
          <SheetDescription>Applies to every list.</SheetDescription>
        </SheetHeader>
        <SheetClose asChild>
          <Button>Done</Button>
        </SheetClose>
      </SheetContent>
    </Sheet>
  );
}

describe('Sheet', () => {
  it('opens via the trigger as role dialog named by its title, from the bottom with a handle', async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.click(screen.getByRole('button', { name: 'Open sheet' }));
    const sheet = screen.getByRole('dialog', { name: 'Sort entries' });
    expect(sheet).toHaveAccessibleDescription('Applies to every list.');
    expect(sheet).toHaveClass('ds-sheet', 'ds-sheet--bottom', 'product');
    expect(sheet.querySelector('.ds-sheet-handle')).toHaveAttribute('aria-hidden', 'true');
    expect(sheet).toContainElement(document.activeElement as HTMLElement);
    expect(document.querySelector('.ds-overlay')).toHaveAttribute('data-state', 'open');
  });

  it('closes with Escape, returns focus to the trigger and releases the scroll lock', async () => {
    const user = userEvent.setup();
    render(<Example />);
    const trigger = screen.getByRole('button', { name: 'Open sheet' });
    await user.click(trigger);
    expect(html).toHaveClass('ds-scroll-locked');
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(trigger).toHaveFocus();
    expect(html).not.toHaveClass('ds-scroll-locked');
  });

  it('closes via SheetClose', async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.click(screen.getByRole('button', { name: 'Open sheet' }));
    await user.click(screen.getByRole('button', { name: 'Done' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(document.querySelector('.ds-overlay')).toBeNull();
  });
});
