import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Pill } from '../../src/ui/pill.js';

describe('Pill', () => {
  it('renders a toggle button with aria-pressed and default classes', () => {
    render(<Pill>Calm</Pill>);
    const pill = screen.getByRole('button', { name: 'Calm' });
    expect(pill).toHaveAttribute('aria-pressed', 'false');
    expect(pill).toHaveClass('ds-pill', 'ds-pill--outline', 'ds-pill--md');
  });

  it('maps appearance and size, merges className and forwards the ref', () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Pill appearance="filled" size="sm" className="product" ref={ref}>
        Calm
      </Pill>,
    );
    const pill = screen.getByRole('button');
    expect(pill).toHaveClass('ds-pill--filled', 'ds-pill--sm', 'product');
    expect(ref.current).toBe(pill);
  });

  it('toggles aria-pressed with Space and Enter', async () => {
    const user = userEvent.setup();
    const onPressedChange = vi.fn();
    render(<Pill onPressedChange={onPressedChange}>Calm</Pill>);
    const pill = screen.getByRole('button');
    await user.tab();
    await user.keyboard(' ');
    expect(pill).toHaveAttribute('aria-pressed', 'true');
    await user.keyboard('{Enter}');
    expect(pill).toHaveAttribute('aria-pressed', 'false');
    expect(onPressedChange).toHaveBeenNthCalledWith(1, true);
    expect(onPressedChange).toHaveBeenNthCalledWith(2, false);
  });

  it('sets no inline style without tone', () => {
    render(<Pill>Calm</Pill>);
    expect(screen.getByRole('button')).not.toHaveAttribute('style');
  });

  it('tone sets exactly --ds-tone and --ds-tone-foreground and nothing else', () => {
    render(
      <Pill tone="200 80% 40%" toneForeground="0 0% 100%">
        Calm
      </Pill>,
    );
    const { style } = screen.getByRole('button');
    expect(style.length).toBe(2);
    expect(Array.from(style).sort()).toEqual(['--ds-tone', '--ds-tone-foreground']);
    expect(style.getPropertyValue('--ds-tone')).toBe('200 80% 40%');
    expect(style.getPropertyValue('--ds-tone-foreground')).toBe('0 0% 100%');
  });

  it('keeps a product style next to the tone', () => {
    render(
      <Pill tone="200 80% 40%" style={{ marginInline: '1rem' }}>
        Calm
      </Pill>,
    );
    const { style } = screen.getByRole('button');
    expect(style.getPropertyValue('--ds-tone')).toBe('200 80% 40%');
    expect(style.getPropertyValue('--ds-tone-foreground')).toBe('');
    expect(style.marginInline).toBe('1rem');
  });

  it('renders a decorative check mark for the filled pressed cue', () => {
    render(
      <Pill appearance="filled" defaultPressed>
        Calm
      </Pill>,
    );
    const check = screen.getByRole('button').querySelector('.ds-pill-check');
    expect(check).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('button', { name: 'Calm' })).toHaveAttribute('aria-pressed', 'true');
  });
});
