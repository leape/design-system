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
    expect(chip).toHaveClass('ds-chip', 'ds-chip--sm');
    expect(chip).toHaveAttribute('data-ds-material', 'outlined');
    expect(chip).not.toHaveAttribute('data-ds-color');
  });

  it('maps size and material, merges className and forwards the ref', () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Chip material="origin" size="md" className="product" ref={ref}>
        Calm
      </Chip>,
    );
    const chip = screen.getByRole('button');
    expect(chip).toHaveClass('ds-chip--md', 'product');
    expect(chip).toHaveAttribute('data-ds-material', 'origin');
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

  it('keeps its material and colour while selected', async () => {
    render(
      <Chip defaultPressed={false} color="turquoise" material="semi-transparent">
        Calm
      </Chip>,
    );
    const chip = screen.getByRole('button');
    await userEvent.click(chip);
    expect(chip).toHaveAttribute('aria-pressed', 'true');
    expect(chip).toHaveAttribute('data-ds-material', 'semi-transparent');
    expect(chip).toHaveAttribute('data-ds-color', 'turquoise');
  });

  it('is a plain button for an action without a pressed prop', async () => {
    const onClick = vi.fn();
    render(
      <Chip material="origin" check onClick={onClick}>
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

  it('follows only pressed when controlled', async () => {
    const { rerender } = render(<Chip pressed={false}>Calm</Chip>);
    const chip = screen.getByRole('button');
    await userEvent.click(chip);
    expect(chip).toHaveAttribute('aria-pressed', 'false');
    rerender(<Chip pressed>Calm</Chip>);
    expect(chip).toHaveAttribute('aria-pressed', 'true');
  });

  it('has a decorative check mark on request, and always with the material origin', () => {
    const { container, rerender } = render(<Chip pressed>Calm</Chip>);
    expect(container.querySelector('.ds-chip-check')).toBeNull();
    rerender(
      <Chip pressed check>
        Calm
      </Chip>,
    );
    expect(container.querySelector('.ds-chip-check')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('button', { name: 'Calm' })).toBeInTheDocument();
    rerender(
      <Chip pressed material="origin">
        Calm
      </Chip>,
    );
    expect(container.querySelector('.ds-chip-check')).not.toBeNull();
  });

  it('renders a link as the chip with asChild', () => {
    const ref = createRef<HTMLButtonElement>();
    const { container } = render(
      <Chip asChild material="origin" size="xs" color="turquoise" className="product" ref={ref}>
        <a href="/work" className="own">
          All projects
        </a>
      </Chip>,
    );
    const link = screen.getByRole('link', { name: 'All projects' });
    expect(link).toHaveAttribute('href', '/work');
    expect(link).toHaveClass('ds-chip', 'ds-chip--xs', 'product', 'own');
    expect(link).not.toHaveAttribute('type');
    expect(link).not.toHaveAttribute('aria-pressed');
    expect(link).toHaveAttribute('data-ds-color', 'turquoise');
    expect(link).toHaveAttribute('data-ds-material', 'origin');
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
