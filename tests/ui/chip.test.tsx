import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Chip } from '../../src/ui/chip.js';

describe('Chip', () => {
  it('renders a toggle button with aria-pressed and default classes', () => {
    render(<Chip defaultPressed={false}>Calm</Chip>);
    const chip = screen.getByRole('button', { name: 'Calm' });
    expect(chip).toHaveAttribute('aria-pressed', 'false');
    expect(chip).toHaveClass('ds-chip', 'ds-chip--outline', 'ds-chip--sm');
  });

  it('maps appearance and size, merges className and forwards the ref', () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Chip appearance="solid" size="md" className="product" ref={ref}>
        Calm
      </Chip>,
    );
    const chip = screen.getByRole('button');
    expect(chip).toHaveClass('ds-chip--solid', 'ds-chip--md', 'product');
    expect(ref.current).toBe(chip);
  });

  it('toggles aria-pressed with Space and Enter', async () => {
    const user = userEvent.setup();
    const onPressedChange = vi.fn();
    render(<Chip onPressedChange={onPressedChange}>Calm</Chip>);
    const chip = screen.getByRole('button');
    await user.tab();
    await user.keyboard(' ');
    expect(chip).toHaveAttribute('aria-pressed', 'true');
    await user.keyboard('{Enter}');
    expect(chip).toHaveAttribute('aria-pressed', 'false');
    expect(onPressedChange).toHaveBeenNthCalledWith(1, true);
    expect(onPressedChange).toHaveBeenNthCalledWith(2, false);
  });

  it('sets no inline style without tone', () => {
    render(<Chip>Calm</Chip>);
    expect(screen.getByRole('button')).not.toHaveAttribute('style');
  });

  it('tone sets exactly --ds-tone and --ds-tone-foreground and nothing else', () => {
    render(
      <Chip tone="200 80% 40%" toneForeground="0 0% 100%">
        Calm
      </Chip>,
    );
    const { style } = screen.getByRole('button');
    expect(style.length).toBe(2);
    expect(Array.from(style).sort()).toEqual(['--ds-tone', '--ds-tone-foreground']);
    expect(style.getPropertyValue('--ds-tone')).toBe('200 80% 40%');
    expect(style.getPropertyValue('--ds-tone-foreground')).toBe('0 0% 100%');
  });

  it('keeps a product style next to the tone', () => {
    render(
      <Chip tone="200 80% 40%" style={{ marginInline: '1rem' }}>
        Calm
      </Chip>,
    );
    const { style } = screen.getByRole('button');
    expect(style.getPropertyValue('--ds-tone')).toBe('200 80% 40%');
    expect(style.getPropertyValue('--ds-tone-foreground')).toBe('');
    expect(style.marginInline).toBe('1rem');
  });

  it('renders a decorative check mark when solid and selected', () => {
    render(
      <Chip appearance="solid" defaultPressed>
        Calm
      </Chip>,
    );
    const check = screen.getByRole('button').querySelector('.ds-chip-check');
    expect(check).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('button', { name: 'Calm' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('is a plain button for an action without a pressed prop', async () => {
    const onClick = vi.fn();
    render(
      <Chip appearance="solid" check onClick={onClick}>
        Add entry
      </Chip>,
    );
    const chip = screen.getByRole('button', { name: 'Add entry' });
    expect(chip).toHaveAttribute('type', 'button');
    expect(chip).not.toHaveAttribute('aria-pressed');
    expect(chip.querySelector('.ds-chip-check')).toBeNull();
    await userEvent.click(chip);
    expect(onClick).toHaveBeenCalledOnce();
    expect(chip).not.toHaveAttribute('aria-pressed');
  });

  it('follows pressed when controlled', () => {
    const { rerender } = render(<Chip pressed={false}>Calm</Chip>);
    expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'false');
    rerender(<Chip pressed>Calm</Chip>);
    expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'true');
  });

  it.each(['outline', 'soft'] as const)('%s has a check mark only on request', (appearance) => {
    const { container, rerender } = render(
      <Chip appearance={appearance} pressed>
        Calm
      </Chip>,
    );
    expect(container.querySelector('.ds-chip-check')).toBeNull();
    rerender(
      <Chip appearance={appearance} pressed check>
        Calm
      </Chip>,
    );
    expect(container.querySelector('.ds-chip-check')).not.toBeNull();
  });

  it('renders a link as the chip with asChild', () => {
    const ref = createRef<HTMLButtonElement>();
    const { container } = render(
      <Chip asChild appearance="solid" size="xs" tone="200 80% 40%" className="product" ref={ref}>
        <a href="/work" className="own">
          All projects
        </a>
      </Chip>,
    );
    const link = screen.getByRole('link', { name: 'All projects' });
    expect(link).toHaveAttribute('href', '/work');
    expect(link).toHaveClass('ds-chip', 'ds-chip--solid', 'ds-chip--xs', 'product', 'own');
    expect(link).not.toHaveAttribute('type');
    expect(link).not.toHaveAttribute('aria-pressed');
    expect(link.style.getPropertyValue('--ds-tone')).toBe('200 80% 40%');
    expect(link.querySelector('.ds-chip-label')).toHaveTextContent('All projects');
    expect(container.querySelector('button, .ds-chip-check')).toBeNull();
    expect(ref.current).toBe(link);
  });

  it('reports asChild together with a pressed prop in development', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(
      <Chip asChild pressed>
        <a href="/work">All projects</a>
      </Chip>,
    );
    expect(error).toHaveBeenCalledWith(expect.stringContaining('asChild'));
    expect(screen.getByRole('link')).not.toHaveAttribute('aria-pressed');
    error.mockRestore();
  });
});
