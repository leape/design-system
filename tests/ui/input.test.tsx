import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { Input } from '../../src/ui/input.js';

describe('Input', () => {
  it('renders a text field with class and merged className', () => {
    render(<Input aria-label="Name" className="product" />);
    const input = screen.getByRole('textbox', { name: 'Name' });
    expect(input).toHaveClass('ds-input', 'product');
    expect(input).not.toHaveAttribute('aria-invalid');
  });

  it('sets aria-invalid when invalid', () => {
    render(<Input aria-label="Email" invalid />);
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  });

  it('forwards the ref and accepts typing', async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLInputElement>();
    render(<Input aria-label="Name" ref={ref} />);
    await user.type(screen.getByRole('textbox'), 'Ada');
    expect(ref.current).toHaveValue('Ada');
  });
});
