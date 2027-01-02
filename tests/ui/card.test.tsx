import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../../src/ui/card.js';

describe('Card', () => {
  it('renders all parts with their classes', () => {
    render(
      <Card data-testid="card" className="product">
        <CardHeader data-testid="header">
          <CardTitle>Today</CardTitle>
          <CardDescription>Summary</CardDescription>
        </CardHeader>
        <CardContent data-testid="content">Body</CardContent>
        <CardFooter data-testid="footer">Actions</CardFooter>
      </Card>,
    );
    expect(screen.getByTestId('card')).toHaveClass('ds-card', 'product');
    expect(screen.getByTestId('header')).toHaveClass('ds-card-header');
    expect(screen.getByRole('heading', { level: 3, name: 'Today' })).toHaveClass('ds-card-title');
    expect(screen.getByText('Summary')).toHaveClass('ds-card-description');
    expect(screen.getByTestId('content')).toHaveClass('ds-card-content');
    expect(screen.getByTestId('footer')).toHaveClass('ds-card-footer');
  });

  it('is outlined in the colour of the area, unless told otherwise', () => {
    const { rerender } = render(<Card data-testid="card" />);
    expect(screen.getByTestId('card')).toHaveAttribute('data-ds-material', 'outlined');
    expect(screen.getByTestId('card')).not.toHaveAttribute('data-ds-color');
    rerender(<Card data-testid="card" color="turquoise" material="filled-2" />);
    expect(screen.getByTestId('card')).toHaveAttribute('data-ds-material', 'filled-2');
    expect(screen.getByTestId('card')).toHaveAttribute('data-ds-color', 'turquoise');
  });

  it('forwards the ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Card ref={ref}>Ref</Card>);
    expect(ref.current).toHaveClass('ds-card');
  });

  it('renders the child element with asChild (card and title)', () => {
    render(
      <Card asChild>
        <article aria-label="Entry">
          <CardTitle asChild>
            <h2>Entry</h2>
          </CardTitle>
        </article>
      </Card>,
    );
    expect(screen.getByRole('article', { name: 'Entry' })).toHaveClass('ds-card');
    expect(screen.getByRole('heading', { level: 2 })).toHaveClass('ds-card-title');
  });
});
