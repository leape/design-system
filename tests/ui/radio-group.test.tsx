import { render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { RadioGroup, RadioGroupItem } from '../../src/ui/radio-group.js';

function Example(props: { onValueChange?: (value: string) => void }) {
  return (
    <RadioGroup aria-label="Size" defaultValue="s" className="product" {...props}>
      <RadioGroupItem value="s">Small</RadioGroupItem>
      <RadioGroupItem value="m">Medium</RadioGroupItem>
      <RadioGroupItem value="l">Large</RadioGroupItem>
    </RadioGroup>
  );
}

describe('RadioGroup', () => {
  it('renders a radiogroup with labelled radios', () => {
    render(<Example />);
    expect(screen.getByRole('radiogroup', { name: 'Size' })).toHaveClass(
      'ds-radio-group',
      'product',
    );
    const small = screen.getByRole('radio', { name: 'Small' });
    expect(small).toHaveAttribute('aria-checked', 'true');
    expect(small).toHaveClass('ds-radio-group-item');
    expect(screen.getByRole('radio', { name: 'Medium' })).toHaveAttribute('aria-checked', 'false');
  });

  it('moves the selection with arrow keys', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Example onValueChange={onValueChange} />);
    await user.tab();
    expect(screen.getByRole('radio', { name: 'Small' })).toHaveFocus();
    // Radix selects on focus while an arrow key is held; roving focus moves in a timeout.
    await user.keyboard('{ArrowDown>}');
    const medium = screen.getByRole('radio', { name: 'Medium' });
    await waitFor(() => expect(medium).toHaveFocus());
    await user.keyboard('{/ArrowDown}');
    expect(medium).toHaveAttribute('aria-checked', 'true');
    expect(onValueChange).toHaveBeenLastCalledWith('m');
  });

  it('selects by clicking the label', async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.click(screen.getByText('Large'));
    expect(screen.getByRole('radio', { name: 'Large' })).toHaveAttribute('aria-checked', 'true');
  });

  it('forwards refs and supports items without visible label', () => {
    const groupRef = createRef<HTMLDivElement>();
    const itemRef = createRef<HTMLButtonElement>();
    render(
      <RadioGroup aria-label="Bare" ref={groupRef}>
        <RadioGroupItem value="x" aria-label="X" ref={itemRef} />
      </RadioGroup>,
    );
    expect(groupRef.current).toBe(screen.getByRole('radiogroup'));
    expect(itemRef.current).toBe(screen.getByRole('radio', { name: 'X' }));
  });
});
