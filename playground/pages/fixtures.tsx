import { Pill, type PillAppearance } from '../../src/ui/pill.js';

/**
 * Test fixtures for Property 2 (tests/e2e/accent.spec.ts): Pills of both appearances,
 * pressed and unpressed, untinted and with 12 generated tones. Hidden from navigation.
 */
const tones = Array.from({ length: 12 }, (_, index) => {
  const light = index % 2 === 0;
  return {
    tone: `${index * 30} 70% ${light ? 30 : 60}%`,
    toneForeground: light ? '0 0% 100%' : '0 0% 0%',
  };
});

const variants: Array<{ appearance: PillAppearance; pressed: boolean }> = [
  { appearance: 'outline', pressed: false },
  { appearance: 'outline', pressed: true },
  { appearance: 'filled', pressed: false },
  { appearance: 'filled', pressed: true },
];

function Row(props: { tone?: string; toneForeground?: string }) {
  return (
    <div className="pg-row">
      {variants.map(({ appearance, pressed }) => (
        <Pill
          key={`${appearance}-${pressed}`}
          appearance={appearance}
          defaultPressed={pressed}
          data-fixture={`${appearance}-${pressed ? 'on' : 'off'}`}
          {...props}
        >
          Pill
        </Pill>
      ))}
    </div>
  );
}

export default function FixturesPage() {
  return (
    <>
      <div data-tone-index="none" data-tone="" data-tone-foreground="">
        <Row />
      </div>
      {tones.map((entry, index) => (
        <div
          key={entry.tone}
          data-tone-index={index}
          data-tone={entry.tone}
          data-tone-foreground={entry.toneForeground}
        >
          <Row tone={entry.tone} toneForeground={entry.toneForeground} />
        </div>
      ))}
    </>
  );
}
