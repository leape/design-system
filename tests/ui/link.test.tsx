import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Link } from '../../src/ui/link.js';

const HINT = 'opens in a new tab';
/** jsdom drops the space before the hint; tests/e2e/link.spec.ts checks the real name. */
const withHint = (text: string) => new RegExp(`^${text} ?\\(${HINT}\\)$`);

afterEach(() => vi.restoreAllMocks());

describe('Link', () => {
  it('renders a plain link for internal targets', () => {
    render(
      <Link href="/about" newTabLabel={HINT}>
        About
      </Link>,
    );
    const link = screen.getByRole('link', { name: 'About' });
    expect(link).toHaveClass('ds-link');
    expect(link).toHaveAttribute('href', '/about');
    expect(link).not.toHaveAttribute('target');
    expect(link).not.toHaveAttribute('rel');
    expect(link).not.toHaveAttribute('style');
  });

  it('opens external targets in a new tab and says so in the name', () => {
    render(
      <Link href="https://other.org" ownOrigin="https://example.com" newTabLabel={HINT}>
        Source
      </Link>,
    );
    const link = screen.getByRole('link', { name: withHint('Source') });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('keeps absolute URLs on the own host in the same tab', () => {
    render(
      <Link href="https://example.com/work" ownOrigin="https://example.com" newTabLabel={HINT}>
        Work
      </Link>,
    );
    expect(screen.getByRole('link', { name: 'Work' })).not.toHaveAttribute('target');
  });

  it('lets an explicit target win in both directions', () => {
    render(
      <>
        <Link href="https://other.org" target="_self" newTabLabel={HINT}>
          Same tab
        </Link>
        <Link href="/file.pdf" target="_blank" rel="nofollow" newTabLabel={HINT}>
          File
        </Link>
      </>,
    );
    expect(screen.getByRole('link', { name: 'Same tab' })).toHaveAttribute('target', '_self');
    const file = screen.getByRole('link', { name: withHint('File') });
    expect(file).toHaveAttribute('rel', 'noopener noreferrer nofollow');
  });

  it('shows no icon by default, and an arrow for the kind of target with `icon`', () => {
    render(
      <>
        <Link href="/a">Plain</Link>
        <Link href="/b" icon>
          Internal
        </Link>
        <Link href="https://other.org" newTabLabel={HINT} icon>
          External
        </Link>
        <Link href="https://other.org" target="_self" icon>
          Same tab
        </Link>
      </>,
    );
    const svg = (name: string | RegExp) => screen.getByRole('link', { name }).querySelector('svg');
    expect(svg('Plain')).toBeNull();
    expect(svg('Internal')).toHaveClass('lucide-arrow-right');
    expect(svg(withHint('External'))).toHaveClass('lucide-arrow-up-right');
    expect(svg('Same tab')).toHaveClass('lucide-arrow-up-right');
  });

  it('reports a missing newTabLabel in development', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(<Link href="https://other.org">Source</Link>);
    expect(error).toHaveBeenCalledWith(expect.stringContaining('newTabLabel'));
  });

  it('merges className, keeps style next to the tone and forwards the ref', () => {
    const ref = createRef<HTMLAnchorElement>();
    render(
      <Link href="/a" className="product" tone="200 80% 40%" style={{ marginTop: 4 }} ref={ref}>
        A
      </Link>,
    );
    const link = screen.getByRole('link');
    expect(link).toHaveClass('ds-link', 'product');
    expect(link.style.getPropertyValue('--ds-tone')).toBe('200 80% 40%');
    expect(link.style.marginTop).toBe('4px');
    expect(ref.current).toBe(link);
  });

  it('asChild styles the child, keeps its attributes and adds the hint inside it', () => {
    render(
      <>
        <Link asChild>
          <a href="/child" rel="next">
            Child
          </a>
        </Link>
        <Link asChild href="https://other.org" newTabLabel={HINT}>
          <a data-router="">External child</a>
        </Link>
      </>,
    );
    const child = screen.getByRole('link', { name: 'Child' });
    expect(child).toHaveClass('ds-link');
    expect(child).toHaveAttribute('href', '/child');
    expect(child).toHaveAttribute('rel', 'next');
    const external = screen.getByRole('link', { name: withHint('External child') });
    expect(external).toHaveAttribute('data-router');
    expect(external).toHaveAttribute('target', '_blank');
  });
});
