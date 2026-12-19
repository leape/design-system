import { Pill } from '../../src/ui/pill.js';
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
          <Pill>Sleep</Pill>
          <Pill defaultPressed>Sleep (pressed)</Pill>
          <Pill appearance="filled">Sleep (filled)</Pill>
        </div>
        <div className="pg-row pg-tone-mood">
          <Pill>Mood</Pill>
          <Pill defaultPressed>Mood (pressed)</Pill>
          <Pill appearance="filled" defaultPressed>
            Mood (filled, pressed)
          </Pill>
        </div>
        <div className="pg-row pg-tone-move">
          <Pill>Move</Pill>
          <Pill defaultPressed>Move (pressed)</Pill>
        </div>
      </Demo>
      <Demo title="tone prop per component">
        <Pill tone="196 80% 28%" toneForeground="0 0% 100%">
          Food
        </Pill>
        <Pill tone="196 80% 28%" toneForeground="0 0% 100%" defaultPressed>
          Food (pressed)
        </Pill>
      </Demo>
    </div>
  );
}
