import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { Textarea } from '../../src/ui/textarea.js';

describe('Textarea', () => {
  it('renders a multi-line field with class and merged className', () => {
    render(<Textarea aria-label="Note" className="product" />);
    const textarea = screen.getByRole('textbox', { name: 'Note' });
    expect(textarea.tagName).toBe('TEXTAREA');
    expect(textarea).toHaveClass('ds-textarea', 'product');
  });

  it('sets aria-invalid when invalid', () => {
    render(<Textarea aria-label="Note" invalid />);
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  });

  it('forwards the ref and accepts typing across lines', async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLTextAreaElement>();
    render(<Textarea aria-label="Note" ref={ref} />);
    await user.type(screen.getByRole('textbox'), 'one{Enter}two');
    expect(ref.current).toHaveValue('one\ntwo');
  });
});
