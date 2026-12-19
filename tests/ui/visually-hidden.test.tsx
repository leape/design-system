import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { VisuallyHidden } from '../../src/ui/visually-hidden.js';

describe('VisuallyHidden', () => {
  it('keeps content in the accessible name while hiding it visually', () => {
    render(
      <button type="button">
        <svg aria-hidden="true" />
        <VisuallyHidden className="product">Delete entry</VisuallyHidden>
      </button>,
    );
    expect(screen.getByRole('button', { name: 'Delete entry' })).toBeInTheDocument();
    const hidden = screen.getByText('Delete entry');
    expect(hidden).toHaveClass('ds-visually-hidden', 'product');
    expect(hidden.style.position).toBe('absolute');
  });

  it('forwards the ref', () => {
    const ref = createRef<HTMLSpanElement>();
    render(<VisuallyHidden ref={ref}>Ref</VisuallyHidden>);
    expect(ref.current?.textContent).toBe('Ref');
  });
});
