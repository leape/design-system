import { render, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Checkbox, CheckboxGroup } from '../../src/ui/checkbox.js';
import { Field } from '../../src/ui/field.js';
import { Input } from '../../src/ui/input.js';
import { RadioGroup, RadioGroupItem } from '../../src/ui/radio-group.js';
import { Select } from '../../src/ui/select.js';
import { Switch } from '../../src/ui/switch.js';
import { Textarea } from '../../src/ui/textarea.js';

afterEach(() => vi.restoreAllMocks());

const controls: [string, string, ReactElement][] = [
  ['Input', 'textbox', <Input />],
  ['Textarea', 'textbox', <Textarea />],
  ['Select', 'combobox', <Select />],
  ['Checkbox', 'checkbox', <Checkbox />],
  ['Switch', 'switch', <Switch />],
];
const groups: [string, string, ReactElement][] = [
  [
    'RadioGroup',
    'radiogroup',
    <RadioGroup>
      <RadioGroupItem value="a">A</RadioGroupItem>
    </RadioGroup>,
  ],
  [
    'CheckboxGroup',
    'group',
    <CheckboxGroup>
      <Checkbox>A</Checkbox>
      <Checkbox>B</Checkbox>
    </CheckboxGroup>,
  ],
];

describe('Field', () => {
  it.each(controls)('names and describes %s', (_, role, control) => {
    render(
      <Field label="Name" hint="Help" error="Wrong">
        {control}
      </Field>,
    );
    const element = screen.getByRole(role, { name: 'Name' });
    expect(element).toHaveAccessibleDescription('Help Wrong');
    expect(screen.getByText('Name')).toHaveAttribute('for', element.id);
    if (role !== 'switch') expect(element).toBeInvalid();
  });

  it.each(groups)('names and describes %s, not its items', (_, role, control) => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(
      <Field group label="Name" hint="Help" error="Wrong">
        {control}
      </Field>,
    );
    expect(screen.getByRole(role, { name: 'Name' })).toHaveAccessibleDescription('Help Wrong');
    expect(screen.getByText('Name').tagName).toBe('SPAN');
    const item = screen.getByRole(role === 'group' ? 'checkbox' : 'radio', { name: 'A' });
    expect(item).not.toHaveAttribute('aria-describedby');
    expect(error).not.toHaveBeenCalled();
  });

  it('describes nothing and marks nothing invalid without hint and error', () => {
    const { container } = render(
      <Field label="Name" error={false} className="product">
        <Input />
      </Field>,
    );
    const input = screen.getByRole('textbox', { name: 'Name' });
    expect(input).not.toHaveAttribute('aria-describedby');
    expect(input).not.toHaveAttribute('aria-invalid');
    expect(container.firstChild).toHaveClass('ds-field', 'product');
    expect(container.querySelector('[aria-live="polite"]')).toBeEmptyDOMElement();
  });

  it('keeps the own label of a single checkbox and the own description of a control', () => {
    render(
      <Field error="Agree to continue.">
        <Checkbox aria-describedby="own">I agree</Checkbox>
      </Field>,
    );
    const box = screen.getByRole('checkbox', { name: 'I agree' });
    expect(box.getAttribute('aria-describedby')).toMatch(/^own \S+-error$/);
  });

  it('uses controlId and reports an id on the control in development', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(
      <Field label="Name" controlId="name">
        <Input />
      </Field>,
    );
    expect(screen.getByRole('textbox')).toHaveAttribute('id', 'name');
    expect(error).not.toHaveBeenCalled();
    render(
      <Field label="Other">
        <Input id="own" />
      </Field>,
    );
    expect(screen.getByRole('textbox', { name: 'Other' })).not.toHaveAttribute('id', 'own');
    expect(error).toHaveBeenCalledWith(expect.stringContaining('controlId'));
  });
});
