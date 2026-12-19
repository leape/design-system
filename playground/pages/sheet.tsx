import { Button } from '../../src/ui/button.js';
import { RadioGroup, RadioGroupItem } from '../../src/ui/radio-group.js';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '../../src/ui/sheet.js';
import { Demo } from '../layout.js';

const paragraphs = Array.from({ length: 12 }, (_, index) => index + 1);

export default function SheetPage() {
  return (
    <>
      <Demo title="Bottom sheet">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline">Open sheet</Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Sort entries</SheetTitle>
              <SheetDescription>Applies to every list.</SheetDescription>
            </SheetHeader>
            <RadioGroup defaultValue="newest" aria-label="Sort order">
              <RadioGroupItem value="newest">Newest first</RadioGroupItem>
              <RadioGroupItem value="oldest">Oldest first</RadioGroupItem>
            </RadioGroup>
            <SheetFooter>
              <SheetClose asChild>
                <Button>Done</Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </Demo>
      <Demo title="Long content (scrolls inside, at most 85dvh)">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline">Open long sheet</Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Notes</SheetTitle>
              <SheetDescription>Scroll inside the sheet.</SheetDescription>
            </SheetHeader>
            {paragraphs.map((n) => (
              <p key={n} className="pg-note">
                Paragraph {n}: the page behind stays locked while the sheet is open.
              </p>
            ))}
            <SheetFooter>
              <SheetClose asChild>
                <Button>Close</Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </Demo>
    </>
  );
}
