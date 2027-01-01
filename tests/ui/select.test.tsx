import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Select, type SelectProps } from '../../src/ui/select.js';

const Example = (props: SelectProps) => (
  <Select aria-label="Mood" {...props}>
    <option value="calm">Calm</option>
    <option value="tired">Tired</option>
  </Select>
);

describe('Select', () => {
  it('puts className and style on the wrapper, ref and props on the select', () => {
    const ref = createRef<HTMLSelectElement>();
    render(<Example ref={ref} name="mood" className="product" style={{ width: '160px' }} />);
    const select = screen.getByRole('combobox', { name: 'Mood' });
    expect(ref.current).toBe(select);
    expect(select).toHaveClass('ds-select-control', { exact: true });
    expect(select).toHaveAttribute('name', 'mood');
    expect(select).not.toHaveAttribute('aria-invalid');
    expect(select.parentElement).toHaveClass('ds-select', 'product');
    expect(select.parentElement).toHaveStyle({ width: '160px' });
  });

  it('starts with the first option and reports a change', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Example onChange={onChange} />);
    const select = screen.getByRole('combobox');
    expect(select).toHaveValue('calm');
    await user.selectOptions(select, 'Tired');
    expect(select).toHaveValue('tired');
    expect(onChange).toHaveBeenCalledOnce();
  });

  it('starts with the placeholder, which cannot be chosen and counts as empty', async () => {
    const user = userEvent.setup();
    render(<Example placeholder="Choose a mood" required />);
    const select = screen.getByRole<HTMLSelectElement>('combobox');
    expect(select).toHaveDisplayValue('Choose a mood');
    expect(select).toBeInvalid();
    expect(select.options[0]).toBeDisabled();
    await user.selectOptions(select, 'calm');
    expect(select).toBeValid();
  });

  it.each([{ value: 'tired', onChange: () => {} }, { defaultValue: 'tired' }])(
    'prefers a given value over the placeholder: %o',
    (props) => {
      render(<Example placeholder="Choose a mood" {...props} />);
      expect(screen.getByRole('combobox')).toHaveValue('tired');
    },
  );

  it('sets aria-invalid when invalid', () => {
    render(<Example invalid />);
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-invalid', 'true');
  });
});
