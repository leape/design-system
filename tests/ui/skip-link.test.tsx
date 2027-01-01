import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { expect, it } from 'vitest';
import { SkipLink } from '../../src/ui/skip-link.js';

it('SkipLink renders a link, merges className and forwards props and ref', () => {
  const ref = createRef<HTMLAnchorElement>();
  render(
    <SkipLink href="#main" className="product" data-test="x" ref={ref}>
      Skip to content
    </SkipLink>,
  );
  const link = screen.getByRole('link', { name: 'Skip to content' });
  expect(link).toHaveAttribute('href', '#main');
  expect(link).toHaveAttribute('data-test', 'x');
  expect(link).toHaveClass('ds-skip-link', 'product');
  expect(ref.current).toBe(link);
});
