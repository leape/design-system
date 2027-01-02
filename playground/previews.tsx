import type { ReactNode } from 'react';
import { CalendarDays, Heart, House, Info, Moon, Plus, Settings, Sun } from '../src/icons.js';
import { Badge } from '../src/ui/badge.js';
import { Button } from '../src/ui/button.js';
import { Card, CardContent, CardHeader, CardTitle } from '../src/ui/card.js';
import { Checkbox, CheckboxGroup } from '../src/ui/checkbox.js';
import { Field } from '../src/ui/field.js';
import { Icon } from '../src/ui/icon.js';
import { IconButton } from '../src/ui/icon-button.js';
import { Input } from '../src/ui/input.js';
import { Label } from '../src/ui/label.js';
import { Link } from '../src/ui/link.js';
import { Loader } from '../src/ui/loader.js';
import { Chip } from '../src/ui/chip.js';
import { RadioGroup, RadioGroupItem } from '../src/ui/radio-group.js';
import { SegmentedControl } from '../src/ui/segmented-control.js';
import { Select } from '../src/ui/select.js';
import { SkipLink } from '../src/ui/skip-link.js';
import { Switch } from '../src/ui/switch.js';
import { TabBar } from '../src/ui/tab-bar.js';
import { Textarea } from '../src/ui/textarea.js';

/**
 * Tile previews for the start page, by page id. Overlays show their surface as plain markup
 * (`pg-static` takes them out of their fixed position), because tiles are not interactive.
 */
export const previews: Record<string, ReactNode> = {
  button: (
    <>
      <Button>Save</Button>
      <Button variant="outline">Cancel</Button>
    </>
  ),
  link: (
    <Link href="#link" icon>
      Read more
    </Link>
  ),
  icon: (
    <>
      <Icon as={Sun} size="lg" />
      <Icon as={Moon} size="lg" />
      <Icon as={Heart} size="lg" />
    </>
  ),
  'icon-button': (
    <>
      <IconButton label="Add">
        <Icon as={Plus} />
      </IconButton>
      <IconButton label="Settings" variant="outline">
        <Icon as={Settings} />
      </IconButton>
    </>
  ),
  text: (
    <div className="pg-stack">
      <span className="ds-text-heading-md">Heading</span>
      <span className="ds-text-body-sm">Body text</span>
    </div>
  ),
  field: (
    <Field label="Email" error="Enter a valid email address.">
      <Input defaultValue="ada@" />
    </Field>
  ),
  input: <Input aria-label="Name" defaultValue="Ada Lovelace" />,
  textarea: <Textarea aria-label="Note" rows={2} defaultValue="A calm day by the sea." />,
  select: (
    <Select aria-label="Mood" defaultValue="calm">
      <option value="calm">Calm</option>
    </Select>
  ),
  label: (
    <Label className="pg-stack">
      City
      <Input />
    </Label>
  ),
  badge: (
    <>
      <Badge>Draft</Badge>
      <Badge appearance="solid" number={1}>
        Discovery
      </Badge>
    </>
  ),
  card: (
    <Card className="pg-stack">
      <CardHeader>
        <CardTitle>Morning check-in</CardTitle>
      </CardHeader>
      <CardContent>Two minutes, three questions.</CardContent>
    </Card>
  ),
  'visually-hidden': <span className="pg-tile-hidden">Only read aloud</span>,
  chip: (
    <>
      <Chip defaultPressed>Calm</Chip>
      <Chip defaultPressed={false}>Tired</Chip>
    </>
  ),
  switch: (
    <>
      <Switch aria-label="On" defaultChecked />
      <Switch aria-label="Off" />
    </>
  ),
  checkbox: (
    <CheckboxGroup aria-label="Remind me by">
      <Checkbox defaultChecked>Email</Checkbox>
      <Checkbox>Message</Checkbox>
    </CheckboxGroup>
  ),
  'radio-group': (
    <RadioGroup aria-label="Order" defaultValue="newest">
      <RadioGroupItem value="newest">Newest first</RadioGroupItem>
      <RadioGroupItem value="oldest">Oldest first</RadioGroupItem>
    </RadioGroup>
  ),
  'segmented-control': (
    <SegmentedControl
      aria-label="Range"
      defaultValue="week"
      items={[
        { value: 'day', label: 'Day' },
        { value: 'week', label: 'Week' },
      ]}
    />
  ),
  'skip-link': (
    <SkipLink href="#main" className="pg-shown">
      Skip to content
    </SkipLink>
  ),
  'tab-bar': (
    <div className="pg-device">
      <TabBar
        aria-label="Preview"
        activeId="today"
        onSelect={() => {}}
        items={[
          { id: 'today', label: 'Today', icon: <Icon as={House} /> },
          { id: 'calendar', label: 'Calendar', icon: <Icon as={CalendarDays} /> },
        ]}
      />
    </div>
  ),
  dialog: (
    <div className="ds-dialog pg-static">
      <div className="ds-dialog-title">Delete entry?</div>
      <div className="ds-dialog-footer">
        <Button size="sm" variant="outline">
          Cancel
        </Button>
        <Button size="sm" variant="destructive">
          Delete
        </Button>
      </div>
    </div>
  ),
  sheet: (
    <div className="ds-sheet pg-static pg-static--bottom">
      <div className="ds-sheet-title">Sort entries</div>
      <Button size="sm">Done</Button>
    </div>
  ),
  toast: (
    <div className="ds-toast pg-static">
      <div className="ds-toast-title">Entry saved</div>
      <div className="ds-toast-description">Mood: calm, 08:30</div>
    </div>
  ),
  loader: (
    <>
      <Loader size="lg" />
      <Loader variant="dots" size="lg" />
    </>
  ),
  popover: (
    <div className="pg-tile-column">
      <IconButton label="Info" variant="outline">
        <Icon as={Info} />
      </IconButton>
      <div className="ds-popover pg-static">Estimated from twelve interviews.</div>
    </div>
  ),
  tooltip: (
    <div className="pg-tile-column">
      <div className="ds-tooltip pg-static">Copies the link</div>
      <Button variant="outline">Share</Button>
    </div>
  ),
  colors: (
    <>
      <div className="pg-tone-surface" data-ds-color="primary" data-ds-material="origin">
        Primary
      </div>
      <div className="pg-tone-surface" data-ds-color="success" data-ds-material="filled-2">
        Success
      </div>
    </>
  ),
  accent: (
    <>
      <Chip tone="222 62% 36%" toneForeground="0 0% 100%" defaultPressed>
        Sleep
      </Chip>
      <Chip tone="178 70% 24%" toneForeground="0 0% 100%" defaultPressed>
        Move
      </Chip>
    </>
  ),
};
