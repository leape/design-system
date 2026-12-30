import { render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Button } from '../../src/ui/button.js';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  type TooltipContentProps,
} from '../../src/ui/tooltip.js';

function Example(props: TooltipContentProps & { defaultOpen?: boolean }) {
  const { defaultOpen, ...contentProps } = props;
  return (
    <Tooltip defaultOpen={defaultOpen}>
      <TooltipTrigger asChild>
        <Button variant="outline">Share</Button>
      </TooltipTrigger>
      <TooltipContent {...contentProps}>Copies the link</TooltipContent>
    </Tooltip>
  );
}

describe('Tooltip', () => {
  it('renders nothing until opened', () => {
    render(<Example />);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Share' })).toHaveClass('ds-tooltip-trigger');
  });

  it('opens on keyboard focus and describes the trigger', async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.tab();
    const tooltip = await screen.findByRole('tooltip');
    expect(tooltip).toHaveTextContent('Copies the link');
    expect(screen.getByRole('button', { name: 'Share' })).toHaveAccessibleDescription(
      'Copies the link',
    );
  });

  it('closes on Escape', async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.tab();
    await screen.findByRole('tooltip');
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('tooltip')).not.toBeInTheDocument());
  });

  it('applies the class, bottom placement and no arrow by default', () => {
    render(<Example defaultOpen className="product" />);
    const surface = document.querySelector('.ds-tooltip');
    expect(surface).toHaveClass('ds-tooltip', 'product');
    expect(surface).toHaveAttribute('data-side', 'bottom');
    expect(surface?.querySelector('svg')).toBeNull();
  });

  it('maps side', () => {
    render(<Example defaultOpen side="top" />);
    const surface = document.querySelector('.ds-tooltip');
    expect(surface).toHaveAttribute('data-side', 'top');
  });
});
