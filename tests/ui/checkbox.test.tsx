import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { createRef } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Checkbox, CheckboxGroup } from '../../src/ui/checkbox.js';

afterEach(() => vi.restoreAllMocks());

describe('Checkbox', () => {
  it('toggles with the label and with Space', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(<Checkbox onCheckedChange={onCheckedChange}>Email</Checkbox>);
    const box = screen.getByRole('checkbox', { name: 'Email' });
    expect(box).not.toBeChecked();
    await user.click(screen.getByText('Email'));
    expect(box).toBeChecked();
    expect(onCheckedChange).toHaveBeenLastCalledWith(true);
    box.focus();
    await user.keyboard(' ');
    expect(box).not.toBeChecked();
  });

  it('exposes the indeterminate state and reports true on the next click', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(
      <Checkbox checked="indeterminate" onCheckedChange={onCheckedChange}>
        All
      </Checkbox>,
    );
    const box = screen.getByRole('checkbox');
    expect(box).toBePartiallyChecked();
    await user.click(box);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it('renders only the box without children; className, id and ref go to it', () => {
    const ref = createRef<HTMLButtonElement>();
    const { container } = render(
      <Checkbox ref={ref} id="own" aria-label="Row 1" className="product" invalid />,
    );
    const box = screen.getByRole('checkbox', { name: 'Row 1' });
    expect(ref.current).toBe(box);
    expect(container.firstChild).toBe(box);
    expect(box).toHaveAttribute('id', 'own');
    expect(box).toHaveClass('ds-checkbox', 'product');
    expect(box).toHaveAttribute('aria-invalid', 'true');
  });

  it('submits its value with a form', () => {
    const { container } = render(
      <form>
        <Checkbox name="channel" value="email" defaultChecked>
          Email
        </Checkbox>
        <Checkbox name="channel" value="message">
          Message
        </Checkbox>
      </form>,
    );
    expect(new FormData(container.querySelector('form')!).getAll('channel')).toEqual(['email']);
  });
});

describe('CheckboxGroup', () => {
  it('is a named group and reports a missing name in development', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(<CheckboxGroup aria-label="Channels" className="product" />);
    expect(screen.getByRole('group', { name: 'Channels' })).toHaveClass(
      'ds-checkbox-group',
      'product',
    );
    expect(error).not.toHaveBeenCalled();
    render(<CheckboxGroup />);
    expect(error).toHaveBeenCalledWith(expect.stringContaining('CheckboxGroup'));
  });
});
