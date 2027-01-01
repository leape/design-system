import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Loader } from '../../src/ui/loader.js';

afterEach(() => vi.restoreAllMocks());

describe('Loader', () => {
  it('is decorative without a label', () => {
    const ref = createRef<HTMLSpanElement>();
    render(<Loader ref={ref} className="product" />);
    expect(ref.current).toHaveClass('ds-loader ds-loader--spinner product', { exact: true });
    expect(ref.current).toHaveAttribute('aria-hidden', 'true');
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('shows its children, which are read out instead of the indicator', () => {
    const { container } = render(<Loader>Saving …</Loader>);
    expect(container.firstChild).not.toHaveAttribute('aria-hidden');
    expect(container.querySelector('.ds-loader-mark')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByText('Saving …')).toHaveClass('ds-loader-text');
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('is a status with the label as its text', () => {
    render(<Loader variant="dots" size="lg" label="Writing an answer" />);
    const status = screen.getByRole('status');
    expect(status).toHaveClass('ds-loader--dots', 'ds-loader--lg');
    expect(status).toHaveTextContent('Writing an answer');
    expect(status).not.toHaveAttribute('aria-hidden');
    expect(status.querySelectorAll('.ds-loader-dot')).toHaveLength(3);
  });

  it('reports an empty label in development and stays decorative', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { container } = render(<Loader label=" " />);
    expect(error).toHaveBeenCalledWith(expect.stringContaining('Loader'));
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
  });
});
