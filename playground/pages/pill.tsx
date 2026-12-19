import { Pill, type PillAppearance } from '../../src/ui/pill.js';
import { Demo } from '../layout.js';

const appearances: PillAppearance[] = ['outline', 'filled'];

export default function PillPage() {
  return (
    <>
      {appearances.map((appearance) => (
        <Demo key={appearance} title={`appearance="${appearance}" (neutral tone)`}>
          <Pill appearance={appearance}>Off</Pill>
          <Pill appearance={appearance} defaultPressed>
            Pressed
          </Pill>
          <Pill appearance={appearance} size="sm">
            Small
          </Pill>
          <Pill appearance={appearance} disabled>
            Disabled
          </Pill>
          <Pill appearance={appearance} defaultPressed disabled>
            Pressed, disabled
          </Pill>
        </Demo>
      ))}
      <Demo title="tone prop (HSL channels)">
        <Pill tone="200 80% 30%" toneForeground="0 0% 100%">
          Outline
        </Pill>
        <Pill tone="200 80% 30%" toneForeground="0 0% 100%" defaultPressed>
          Outline pressed
        </Pill>
        <Pill appearance="filled" tone="200 80% 30%" toneForeground="0 0% 100%">
          Filled
        </Pill>
        <Pill appearance="filled" tone="200 80% 30%" toneForeground="0 0% 100%" defaultPressed>
          Filled pressed
        </Pill>
      </Demo>
    </>
  );
}
