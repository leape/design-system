import { useId } from 'react';
import { Button } from '../../src/ui/button.js';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '../../src/ui/dialog.js';
import { Label } from '../../src/ui/label.js';
import { Select } from '../../src/ui/select.js';
import { Demo } from '../layout.js';

export default function SelectPage() {
  const id = useId();
  return (
    <>
      <Demo title="With a visible label">
        <div className="pg-stack">
          <Label htmlFor={`${id}-sort`}>Sort by</Label>
          <Select id={`${id}-sort`} defaultValue="newest">
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="title">Title</option>
          </Select>
        </div>
      </Demo>
      <Demo title="Groups and a disabled option">
        <div className="pg-stack">
          <Label htmlFor={`${id}-city`}>City</Label>
          <Select id={`${id}-city`} placeholder="Choose a city">
            <optgroup label="Germany">
              <option value="berlin">Berlin</option>
              <option value="hamburg">Hamburg</option>
            </optgroup>
            <optgroup label="Denmark">
              <option value="aarhus">Aarhus</option>
              <option value="copenhagen" disabled>
                Copenhagen (sold out)
              </option>
            </optgroup>
          </Select>
        </div>
      </Demo>
      <Demo title="With an error message">
        <div className="pg-stack">
          <Label htmlFor={`${id}-size`}>Size</Label>
          <Select
            id={`${id}-size`}
            placeholder="Choose a size"
            invalid
            aria-describedby={`${id}-hint`}
          >
            <option value="s">Small</option>
            <option value="l">Large</option>
          </Select>
          <span id={`${id}-hint`} className="pg-note">
            Choose a size to continue.
          </span>
        </div>
      </Demo>
      <Demo title="Inside a dialog">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Dialog with select</Button>
          </DialogTrigger>
          <DialogContent aria-describedby={undefined}>
            <DialogTitle>Move entry</DialogTitle>
            <Select aria-label="Folder" defaultValue="inbox">
              <option value="inbox">Inbox</option>
              <option value="archive">Archive</option>
            </Select>
          </DialogContent>
        </Dialog>
      </Demo>
    </>
  );
}
