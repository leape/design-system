import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Button } from '../../src/ui/button.js';

describe('Button', () => {
  it('renders a button named by its content, type="button" by default', () => {
    render(<Button>Save</Button>);
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveClass('ds-button', 'ds-button--default', 'ds-button--md');
  });

  it('keeps an explicit type', () => {
    render(<Button type="submit">Send</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
  });

  it('maps variant and size to classes and merges className', () => {
    render(
      <Button variant="ghost" size="lg" className="product">
        Go
      </Button>,
    );
    expect(screen.getByRole('button')).toHaveClass(
      'ds-button',
      'ds-button--ghost',
      'ds-button--lg',
      'product',
    );
  });

  it('forwards the ref', () => {
    const ref = createRef<HTMLButtonElement>();
    render(<Button ref={ref}>Ref</Button>);
    expect(ref.current).toBe(screen.getByRole('button'));
  });

  it('renders the child element with asChild', () => {
    render(
      <Button asChild variant="link">
        <a href="/next">Next</a>
      </Button>,
    );
    const link = screen.getByRole('link', { name: 'Next' });
    expect(link).toHaveClass('ds-button', 'ds-button--link');
    expect(link).not.toHaveAttribute('type');
  });

  it('activates with Enter and Space, not when disabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const { rerender } = render(<Button onClick={onClick}>Press</Button>);
    await user.tab();
    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(2);

    rerender(
      <Button onClick={onClick} disabled>
        Press
      </Button>,
    );
    await user.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(2);
  });
});
