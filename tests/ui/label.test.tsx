import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { Input } from '../../src/ui/input.js';
import { Label } from '../../src/ui/label.js';

describe('Label', () => {
  it('names its control and focuses it on click', async () => {
    const user = userEvent.setup();
    render(
      <>
        <Label htmlFor="name" className="product">
          Name
        </Label>
        <Input id="name" />
      </>,
    );
    const input = screen.getByRole('textbox', { name: 'Name' });
    expect(screen.getByText('Name')).toHaveClass('ds-label', 'product');
    await user.click(screen.getByText('Name'));
    expect(input).toHaveFocus();
  });

  it('forwards the ref', () => {
    const ref = createRef<HTMLLabelElement>();
    render(<Label ref={ref}>Ref</Label>);
    expect(ref.current?.tagName).toBe('LABEL');
  });
});
