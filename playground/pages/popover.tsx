import { useId } from 'react';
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
      <Demo title="With controls">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">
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
                <Button size="sm">Done</Button>
              </PopoverClose>
            </div>
          </PopoverContent>
        </Popover>
      </Demo>
      <Demo title="Placement">
        {SIDES.map((side) => (
          <Popover key={side}>
            <PopoverTrigger asChild>
              <Button variant="outline">Popover {side}</Button>
            </PopoverTrigger>
            <PopoverContent side={side} aria-label={`Placed ${side}`}>
              Placed {side}
            </PopoverContent>
          </Popover>
        ))}
      </Demo>
      <Demo title="Inside a dialog">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Dialog with popover</Button>
          </DialogTrigger>
          <DialogContent aria-describedby={undefined}>
            <DialogTitle>Share list</DialogTitle>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline">Who can see this?</Button>
              </PopoverTrigger>
              <PopoverContent aria-label="Visibility">
                <div className="pg-stack">
                  Only people with the link.
                  <Button size="sm">Copy link</Button>
                </div>
              </PopoverContent>
            </Popover>
          </DialogContent>
        </Dialog>
      </Demo>
    </>
  );
}
