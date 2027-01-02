import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { Badge } from '../../src/ui/badge.js';

describe('Badge', () => {
  it('renders static text with default classes, merged className and ref', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <Badge ref={ref} className="product">
        Draft
      </Badge>,
    );
    expect(ref.current).toHaveClass('ds-badge ds-badge--xs product', {
      exact: true,
    });
    expect(ref.current).toHaveTextContent(/^Draft$/);
    expect(ref.current).not.toHaveAttribute('style');
    expect(ref.current!.querySelector('.ds-badge-number')).toBeNull();
  });

  it('keeps number and text apart', () => {
    const { container } = render(<Badge number={1}>Discovery</Badge>);
    expect(container.textContent).toBe('1 Discovery');
    expect(screen.getByText('1')).toHaveClass('ds-badge-number');
  });

  it('renders only the circle without children, also for 0', () => {
    const { container } = render(<Badge number={0} />);
    expect(container.textContent).toBe('0');
    expect(container.querySelector('.ds-badge-text')).toBeNull();
  });

  it('sets colour and material as attributes, outlined and without a colour by default', () => {
    const { container, rerender } = render(<Badge>Food</Badge>);
    const badge = container.firstElementChild!;
    expect(badge).toHaveAttribute('data-ds-material', 'outlined');
    expect(badge).not.toHaveAttribute('data-ds-color');
    rerender(
      <Badge color="turquoise" material="origin">
        Food
      </Badge>,
    );
    expect(badge).toHaveAttribute('data-ds-material', 'origin');
    expect(badge).toHaveAttribute('data-ds-color', 'turquoise');
    expect(badge).not.toHaveAttribute('color');
  });
});
