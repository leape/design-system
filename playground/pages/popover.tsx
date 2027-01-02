import { useEffect, useId } from 'react';
import { hoverPopovers } from '../../src/dom/popover.js';
import { Info, SlidersHorizontal } from '../../src/icons.js';
import { Button } from '../../src/ui/button.js';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '../../src/ui/dialog.js';
import { Icon } from '../../src/ui/icon.js';
import { IconButton } from '../../src/ui/icon-button.js';
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
  type PopoverContentProps,
} from '../../src/ui/popover.js';
import { Switch } from '../../src/ui/switch.js';
import { Demo } from '../layout.js';

const SIDES: NonNullable<PopoverContentProps['side']>[] = ['bottom', 'top', 'left', 'right'];

export default function PopoverPage() {
  const headingId = useId();
  useEffect(() => {
    // React leaves out `autofocus` on a div; in plain HTML it is part of the markup
    for (const surface of document.querySelectorAll('.ds-popover[popover]')) {
      surface.setAttribute('autofocus', '');
    }
    return hoverPopovers();
  }, []);
  return (
    <>
      <Demo title="Toggletip (text only)">
        <Popover>
          <PopoverTrigger asChild>
            <IconButton label="About this figure" variant="ghost">
              <Icon as={Info} />
            </IconButton>
          </PopoverTrigger>
          <PopoverContent aria-label="About this figure">
            Estimated from twelve interviews, as of December.
          </PopoverContent>
        </Popover>
      </Demo>
      <Demo title="Also on hover">
        <Popover openOnHover>
          <PopoverTrigger asChild>
            <Button>How we count</Button>
          </PopoverTrigger>
          <PopoverContent aria-label="How we count">
            Every entry counts once, also if it was edited later.
          </PopoverContent>
        </Popover>
      </Demo>
      <Demo title="With controls">
        <Popover>
          <PopoverTrigger asChild>
            <Button>
              <Icon as={SlidersHorizontal} />
              View options
            </Button>
          </PopoverTrigger>
          <PopoverContent align="start" aria-labelledby={headingId}>
            <div className="pg-stack">
              <strong id={headingId}>View options</strong>
              <div className="pg-row">
                <Switch aria-label="Show weekends" defaultChecked />
                <span aria-hidden="true">Show weekends</span>
              </div>
              <PopoverClose asChild>
                <Button variant="primary" size="sm">
                  Done
                </Button>
              </PopoverClose>
            </div>
          </PopoverContent>
        </Popover>
      </Demo>
      <Demo title="Placement">
        {SIDES.map((side) => (
          <Popover key={side}>
            <PopoverTrigger asChild>
              <Button>Popover {side}</Button>
            </PopoverTrigger>
            <PopoverContent side={side} aria-label={`Placed ${side}`}>
              {`Placed ${side}`}
            </PopoverContent>
          </Popover>
        ))}
      </Demo>
      <Demo title="Native (no React)">
        {SIDES.map((side) => (
          <span key={side}>
            <button
              type="button"
              className="ds-button ds-button--md"
              data-ds-material="outlined"
              popoverTarget={`native-popover-${side}`}
            >
              Native {side}
            </button>
            <div
              popover="auto"
              id={`native-popover-${side}`}
              className="ds-popover"
              data-ds-color="neutral"
              data-ds-material="filled-1"
              role="dialog"
              aria-label={`Native ${side}`}
              tabIndex={-1}
              data-side={side}
            >
              {`Placed ${side} by the browser`}
            </div>
          </span>
        ))}
        <span>
          <button
            type="button"
            className="ds-button ds-button--md"
            data-ds-material="outlined"
            popoverTarget="native-popover-hover"
            data-popover-hover=""
          >
            Native, also on hover
          </button>
          <div
            popover="auto"
            id="native-popover-hover"
            className="ds-popover"
            data-ds-color="neutral"
            data-ds-material="filled-1"
            role="dialog"
            aria-label="Native, also on hover"
            tabIndex={-1}
            data-align="start"
          >
            Opens on hover with the helper, and on click <strong>without any script</strong>.
          </div>
        </span>
      </Demo>
      <Demo title="Inside a dialog">
        <Dialog>
          <DialogTrigger asChild>
            <Button>Dialog with popover</Button>
          </DialogTrigger>
          <DialogContent aria-describedby={undefined}>
            <DialogTitle>Share list</DialogTitle>
            <Popover>
              <PopoverTrigger asChild>
                <Button>Who can see this?</Button>
              </PopoverTrigger>
              <PopoverContent aria-label="Visibility">
                <div className="pg-stack">
                  Only people with the link.
                  <Button variant="primary" size="sm">
                    Copy link
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          </DialogContent>
        </Dialog>
      </Demo>
    </>
  );
}
