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
    expect(ref.current).toHaveClass('ds-badge ds-badge--soft ds-badge--xs product', {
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

  it('tone sets only the accent variables, next to a product style', () => {
    render(
      <Badge
        data-testid="badge"
        tone="200 80% 40%"
        toneForeground="0 0% 100%"
        style={{ margin: 4 }}
      >
        Food
      </Badge>,
    );
    const { style } = screen.getByTestId('badge');
    expect(style.getPropertyValue('--ds-tone')).toBe('200 80% 40%');
    expect(style.getPropertyValue('--ds-tone-foreground')).toBe('0 0% 100%');
    expect(style.margin).toBe('4px');
  });
});
