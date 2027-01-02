import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Button } from '../../src/ui/button.js';

describe('Button', () => {
  it('renders a button named by its content, type="button" by default', () => {
    render(<Button>Save</Button>);
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveClass('ds-button', 'ds-button--default', 'ds-button--md');
  });

  it('keeps an explicit type', () => {
    render(<Button type="submit">Send</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
  });

  it('maps variant and size to classes and merges className', () => {
    render(
      <Button variant="ghost" size="lg" className="product">
        Go
      </Button>,
    );
    expect(screen.getByRole('button')).toHaveClass(
      'ds-button',
      'ds-button--ghost',
      'ds-button--lg',
      'product',
    );
  });

  it.each([
    ['default', 'outlined', null],
    ['filled', 'outlined', null],
    ['ghost', 'transparent', null],
    ['link', 'transparent', null],
    ['primary', 'origin', 'primary'],
    ['destructive', 'origin', 'critical'],
  ] as const)('%s has the material %s and the colour %s', (variant, material, color) => {
    render(<Button variant={variant}>Go</Button>);
    const button = screen.getByRole('button');
    expect(button.getAttribute('data-ds-material')).toBe(material);
    expect(button.getAttribute('data-ds-color')).toBe(color);
  });

  it('takes a colour where the variant has none, and a material only as default', () => {
    render(
      <>
        <Button color="turquoise" material="semi-transparent">
          Default
        </Button>
        <Button variant="filled" color="turquoise">
          Filled
        </Button>
      </>,
    );
    const button = screen.getByRole('button', { name: 'Default' });
    expect(button).toHaveAttribute('data-ds-color', 'turquoise');
    expect(button).toHaveAttribute('data-ds-material', 'semi-transparent');
    expect(screen.getByRole('button', { name: 'Filled' })).toHaveAttribute(
      'data-ds-color',
      'turquoise',
    );
  });

  it('keeps the colour of a role, in types and at runtime', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(
      <>
        {/* @ts-expect-error a role has its own colour */}
        <Button variant="primary" color="green">
          Save
        </Button>
        {/* @ts-expect-error only `default` takes a material */}
        <Button variant="destructive" material="vibrant">
          Delete
        </Button>
      </>,
    );
    expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute(
      'data-ds-color',
      'primary',
    );
    expect(screen.getByRole('button', { name: 'Delete' })).toHaveAttribute(
      'data-ds-material',
      'origin',
    );
    expect(error).toHaveBeenCalledTimes(2);
    error.mockRestore();
  });

  it('forwards the ref', () => {
    const ref = createRef<HTMLButtonElement>();
    render(<Button ref={ref}>Ref</Button>);
    expect(ref.current).toBe(screen.getByRole('button'));
  });

  it('renders the child element with asChild', () => {
    render(
      <Button asChild variant="link">
        <a href="/next">Next</a>
      </Button>,
    );
    const link = screen.getByRole('link', { name: 'Next' });
    expect(link).toHaveClass('ds-button', 'ds-button--link');
    expect(link).not.toHaveAttribute('type');
  });

  it('activates with Enter and Space, not when disabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const { rerender } = render(<Button onClick={onClick}>Press</Button>);
    await user.tab();
    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(2);

    rerender(
      <Button onClick={onClick} disabled>
        Press
      </Button>,
    );
    await user.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(2);
  });
});
