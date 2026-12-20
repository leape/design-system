import type { SVGProps } from 'react';
import { CalendarDays, Heart, Moon, Sparkles, Sun } from '../../src/icons.js';
import { Icon, IconProvider, type IconSize } from '../../src/ui/icon.js';
import { IconButton } from '../../src/ui/icon-button.js';
import { Pill } from '../../src/ui/pill.js';
import { Demo } from '../layout.js';

const sizes: IconSize[] = ['sm', 'md', 'lg'];

// A product-owned replacement for the named `check` icon (any SVG component works)
function DotCheck(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <circle cx="12" cy="12" r="5" />
    </svg>
  );
}

export default function IconPage() {
  return (
    <>
      <Demo title="Sizes (sm, md, lg)">
        {sizes.map((size) => (
          <Icon key={size} as={Sun} size={size} label={`Sun (${size})`} />
        ))}
      </Demo>
      <Demo title="Lucide defaults from @leape/design-system/icons">
        <Icon as={CalendarDays} label="Calendar" />
        <Icon as={Moon} label="Moon" />
        <Icon as={Sparkles} label="Sparkles" />
        <Icon as={Heart} label="Heart" />
      </Demo>
      <Demo title="Container sets the size (IconButton)">
        <IconButton label="Favourite" variant="outline">
          <Icon as={Heart} />
        </IconButton>
      </Demo>
      <Demo title="Named icons: default and overridden via IconProvider">
        <Pill appearance="filled" defaultPressed>
          Default check
        </Pill>
        <IconProvider icons={{ check: DotCheck }}>
          <Pill appearance="filled" defaultPressed>
            Product check
          </Pill>
        </IconProvider>
      </Demo>
    </>
  );
}
