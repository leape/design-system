import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  type ToastVariant,
} from '../../src/ui/toast.js';

function Example({
  variant,
  onAction,
  closeLabel,
}: {
  variant?: ToastVariant;
  onAction?: () => void;
  closeLabel?: string;
}) {
  return (
    <ToastProvider>
      <Toast variant={variant} className="product">
        <ToastTitle>Entry saved</ToastTitle>
        <ToastDescription>Mood: calm</ToastDescription>
        <ToastAction altText="Undo from the entry menu" onClick={onAction}>
          Undo
        </ToastAction>
        <ToastClose label={closeLabel} />
      </Toast>
      <ToastViewport />
    </ToastProvider>
  );
}

describe('Toast', () => {
  it('renders title and description, announced through a status region', async () => {
    render(<Example />);
    const toast = screen.getByText('Entry saved').closest('li');
    expect(toast).toHaveClass('ds-toast', 'ds-toast--default', 'product');
    expect(toast).toHaveAttribute('data-state', 'open');
    expect(screen.getByText('Mood: calm')).toHaveClass('ds-toast-description');
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Entry saved'));
  });

  it('applies the destructive variant class', () => {
    render(<Example variant="destructive" />);
    expect(screen.getByText('Entry saved').closest('li')).toHaveClass('ds-toast--destructive');
  });

  it('renders the action as a DS button and calls onClick', async () => {
    const user = userEvent.setup();
    const onAction = vi.fn();
    render(<Example onAction={onAction} />);
    const action = screen.getByRole('button', { name: 'Undo' });
    expect(action).toHaveClass('ds-button', 'ds-toast-action');
    await user.click(action);
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it('closes via the close button, with an overridable label', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<Example />);
    await user.click(screen.getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(screen.queryByText('Entry saved', { selector: 'li *' })).toBeNull());
    unmount();
    render(<Example closeLabel="Schließen" />);
    expect(screen.getByRole('button', { name: 'Schließen' })).toHaveClass('ds-toast-close');
  });

  it('focuses the viewport with the F8 hotkey', () => {
    render(<Example />);
    // Radix matches the hotkey on `event.code`, which user-event does not set for F-keys
    fireEvent.keyDown(document, { key: 'F8', code: 'F8' });
    expect(document.querySelector('.ds-toast-viewport')).toHaveFocus();
  });
});
