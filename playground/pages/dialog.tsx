import { useId, useState } from 'react';
import { Button } from '../../src/ui/button.js';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../../src/ui/dialog.js';
import { Input } from '../../src/ui/input.js';
import { Label } from '../../src/ui/label.js';
import { Demo } from '../layout.js';

export default function DialogPage() {
  const nameId = useId();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Demo title="Uncontrolled">
        <Dialog>
          <DialogTrigger asChild>
            <Button>Open dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete entry?</DialogTitle>
              <DialogDescription>The entry is removed from this day.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button>Cancel</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button variant="destructive">Delete</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Demo>
      <Demo title="Controlled, with a form">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>Rename</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Rename list</DialogTitle>
              <DialogDescription>Shown in the navigation.</DialogDescription>
            </DialogHeader>
            <form
              className="pg-stack"
              onSubmit={(event) => {
                event.preventDefault();
                setOpen(false);
              }}
            >
              <Label htmlFor={nameId}>Name</Label>
              <Input id={nameId} defaultValue="Evening" />
              <DialogFooter>
                <Button variant="primary" type="submit">
                  Save
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
        <span className="pg-note">open: {String(open)}</span>
      </Demo>
    </>
  );
}
