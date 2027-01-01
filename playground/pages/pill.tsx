import { Pill, type PillAppearance } from '../../src/ui/pill.js';
import { Comparison } from '../layout.js';

const appearances: PillAppearance[] = ['outline', 'filled'];

export default function PillPage() {
  return (
    <Comparison title="Both appearances in every state">
      {appearances.map((appearance) => (
        <div key={appearance} className="pg-row">
          <Pill appearance={appearance}>{appearance}</Pill>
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
        </div>
      ))}
    </Comparison>
  );
}
