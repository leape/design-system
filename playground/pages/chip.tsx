import { useState } from 'react';
import { Plus } from '../../src/icons.js';
import { Chip, type ChipAppearance, type ChipSize } from '../../src/ui/chip.js';
import { Icon } from '../../src/ui/icon.js';
import { Comparison, Demo } from '../layout.js';

const appearances: ChipAppearance[] = ['outline', 'soft', 'solid'];
const sizes: ChipSize[] = ['xs', 'sm', 'md'];
const feelings = [
  'Calm',
  'Tired',
  'Happy',
  'Curious',
  'Restless',
  'Proud',
  'Sad',
  'Focused',
  'Relaxed',
  'Tense',
  'Hopeful',
  'Bored',
];

export default function ChipPage() {
  const [count, setCount] = useState(0);
  return (
    <>
      <Comparison title="All looks in every state">
        {appearances.map((appearance) => (
          <div key={appearance} className="pg-row">
            <Chip appearance={appearance} defaultPressed={false}>
              {appearance}
            </Chip>
            <Chip appearance={appearance} defaultPressed>
              Selected
            </Chip>
            <Chip appearance={appearance} defaultPressed={false} disabled>
              Disabled
            </Chip>
            <Chip appearance={appearance} defaultPressed disabled>
              Selected, disabled
            </Chip>
          </div>
        ))}
      </Comparison>
      <Comparison title="All sizes">
        <div className="pg-row">
          {sizes.map((size) => (
            <Chip key={size} size={size} defaultPressed={false}>
              Size {size}
            </Chip>
          ))}
        </div>
      </Comparison>
      <Comparison title="Size xs on several rows, 8 px apart">
        <div className="pg-chip-rows" role="group" aria-label="Feelings">
          {feelings.map((feeling) => (
            <Chip key={feeling} size="xs" defaultPressed={false}>
              {feeling}
            </Chip>
          ))}
        </div>
      </Comparison>
      <Demo title="For an action">
        <div className="pg-row">
          <Chip onClick={() => setCount(count + 1)}>
            <Icon as={Plus} />
            Add entry
          </Chip>
          <span role="status">{count} added</span>
        </div>
      </Demo>
      <Demo title="asChild (link)">
        <Chip asChild>
          <a href="#chip">Link styled as chip</a>
        </Chip>
      </Demo>
      <Demo title="With a check mark">
        <Chip check defaultPressed>
          Calm
        </Chip>
      </Demo>
    </>
  );
}
