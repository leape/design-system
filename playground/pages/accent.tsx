import { Chip } from '../../src/ui/chip.js';
import { Demo } from '../layout.js';

/**
 * Product-side example (Requirement 9.2). The palette lives in playground.css
 * (.pg-product-tones / .pg-tone-*), not in the DS: a product defines its own colours
 * and hands them to components only through --ds-tone / --ds-tone-foreground.
 */
export default function AccentPage() {
  return (
    <div className="pg-product-tones">
      <p className="pg-note">
        Product example: these colours are defined by the product (playground.css), not by the
        design system.
      </p>
      <Demo title="Scoped tone via a product class">
        <div className="pg-row pg-tone-sleep">
          <Chip defaultPressed={false}>Sleep</Chip>
          <Chip defaultPressed>Sleep (pressed)</Chip>
          <Chip appearance="solid" defaultPressed={false}>
            Sleep (solid)
          </Chip>
        </div>
        <div className="pg-row pg-tone-mood">
          <Chip defaultPressed={false}>Mood</Chip>
          <Chip defaultPressed>Mood (pressed)</Chip>
          <Chip appearance="solid" defaultPressed>
            Mood (solid, pressed)
          </Chip>
        </div>
        <div className="pg-row pg-tone-move">
          <Chip defaultPressed={false}>Move</Chip>
          <Chip defaultPressed>Move (pressed)</Chip>
        </div>
      </Demo>
      <Demo title="tone prop per component">
        <Chip tone="196 80% 28%" toneForeground="0 0% 100%" defaultPressed={false}>
          Food
        </Chip>
        <Chip tone="196 80% 28%" toneForeground="0 0% 100%" defaultPressed>
          Food (pressed)
        </Chip>
      </Demo>
    </div>
  );
}
