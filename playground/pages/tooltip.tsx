import { useEffect } from 'react';
import { dismissableTooltips } from '../../src/dom/tooltip.js';
import { Link } from '../../src/icons.js';
import { Button } from '../../src/ui/button.js';
import { Icon } from '../../src/ui/icon.js';
import { IconButton } from '../../src/ui/icon-button.js';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  type TooltipContentProps,
} from '../../src/ui/tooltip.js';
import { Demo } from '../layout.js';

const SIDES: NonNullable<TooltipContentProps['side']>[] = ['bottom', 'top', 'left', 'right'];

export default function TooltipPage() {
  useEffect(() => dismissableTooltips(), []);
  return (
    <>
      <Demo title="Placement">
        {SIDES.map((side) => (
          <Tooltip key={side}>
            <TooltipTrigger asChild>
              <Button variant="outline">{side}</Button>
            </TooltipTrigger>
            <TooltipContent side={side}>Placed {side}</TooltipContent>
          </Tooltip>
        ))}
      </Demo>
      <Demo title="Delay">
        {(['none', 'fast', 'slow'] as const).map((delay) => (
          <Tooltip key={delay} delay={delay}>
            <TooltipTrigger asChild>
              <Button variant="outline">{delay}</Button>
            </TooltipTrigger>
            <TooltipContent>Delay {delay}</TooltipContent>
          </Tooltip>
        ))}
      </Demo>
      <Demo title="Icon button and long text">
        <Tooltip>
          <TooltipTrigger asChild>
            <IconButton label="Copy link" variant="outline">
              <Icon as={Link} />
            </IconButton>
          </TooltipTrigger>
          <TooltipContent>Copies the address of this case study to the clipboard</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline">Long text</Button>
          </TooltipTrigger>
          <TooltipContent>
            Longer descriptions wrap at the maximum width of 20rem, so the tooltip never grows wider
            than the screen.
          </TooltipContent>
        </Tooltip>
      </Demo>
      <Demo title="CSS only (no React)">
        {SIDES.map((side) => (
          <span key={side} className="ds-tooltip-anchor">
            <button
              type="button"
              className="ds-button ds-button--outline ds-button--md"
              aria-describedby={`css-tooltip-${side}`}
            >
              CSS {side}
            </button>
            <span className="ds-tooltip" role="tooltip" id={`css-tooltip-${side}`} data-side={side}>
              CSS tooltip {side}
            </span>
          </span>
        ))}
        <span className="ds-tooltip-anchor" data-delay="fast">
          <button
            type="button"
            className="ds-button ds-button--outline ds-button--md"
            aria-describedby="css-tooltip-end"
          >
            CSS end, fast
          </button>
          <span
            className="ds-tooltip"
            role="tooltip"
            id="css-tooltip-end"
            data-side="top"
            data-align="end"
          >
            Aligned to the end edge, opens after 300 ms
          </span>
        </span>
      </Demo>
    </>
  );
}
