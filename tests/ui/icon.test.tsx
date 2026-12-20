import { render, renderHook, screen } from '@testing-library/react';
import type { ReactNode, SVGProps } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Check, Heart } from '../../src/icons.js';
import { Icon, IconProvider, useIcon } from '../../src/ui/icon.js';
import { Pill } from '../../src/ui/pill.js';
import { Toast, ToastClose, ToastProvider, ToastViewport } from '../../src/ui/toast.js';

function Custom(props: SVGProps<SVGSVGElement>) {
  return <svg data-testid="custom" {...props} />;
}

describe('Icon', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('is decorative without a label', () => {
    const { container } = render(<Icon as={Heart} />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveAttribute('focusable', 'false');
    expect(svg).toHaveClass('ds-icon');
    expect(svg).not.toHaveAttribute('role');
  });

  it('is an image with an accessible name when labelled', () => {
    render(<Icon as={Heart} label="Favourite" />);
    const img = screen.getByRole('img', { name: 'Favourite' });
    expect(img).not.toHaveAttribute('aria-hidden');
  });

  it('applies the size variant and merges className', () => {
    const { container } = render(<Icon as={Heart} size="lg" className="product" />);
    expect(container.querySelector('svg')).toHaveClass('ds-icon', 'ds-icon--lg', 'product');
  });

  it('reports an empty label in development', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(<Icon as={Heart} label=" " />);
    expect(error).toHaveBeenCalledWith(expect.stringContaining('Icon'));
  });

  it('renders named icons with the Lucide default', () => {
    const { container } = render(<Icon name="close" />);
    expect(container.querySelector('svg')).toHaveClass('ds-icon', 'lucide');
  });
});

describe('IconProvider', () => {
  it('overrides a named icon and keeps the other defaults', () => {
    const wrapper = ({ children }: { children: ReactNode }) => (
      <IconProvider icons={{ close: Custom }}>{children}</IconProvider>
    );
    const { result } = renderHook(() => [useIcon('close'), useIcon('check')], { wrapper });
    expect(result.current[0]).toBe(Custom);
    expect(result.current[1]).toBe(Check);
  });

  it('lets nested providers extend outer ones', () => {
    function Other(props: SVGProps<SVGSVGElement>) {
      return <svg data-testid="other" {...props} />;
    }
    render(
      <IconProvider icons={{ close: Custom }}>
        <IconProvider icons={{ check: Other }}>
          <Icon name="close" />
          <Icon name="check" />
        </IconProvider>
      </IconProvider>,
    );
    expect(screen.getByTestId('custom')).toBeInTheDocument();
    expect(screen.getByTestId('other')).toBeInTheDocument();
  });

  it('replaces the check in Pill and the cross in ToastClose', () => {
    render(
      <IconProvider icons={{ check: Custom, close: Custom }}>
        <Pill appearance="filled" defaultPressed>
          Sleep
        </Pill>
        <ToastProvider>
          <Toast open>
            <ToastClose />
          </Toast>
          <ToastViewport />
        </ToastProvider>
      </IconProvider>,
    );
    expect(screen.getAllByTestId('custom')).toHaveLength(2);
  });
});
