import { defaultTheme, overlays, surfaces, type Material } from '../../src/colors.js';
import { Chip } from '../../src/ui/chip.js';

/**
 * Test fixtures for Property 2 (tests/e2e/chip-colors.spec.ts): Chips in every colour and
 * material, pressed and unpressed. Hidden from navigation.
 */
const colors = [undefined, ...Object.keys(defaultTheme.colors)];
const materials = [...Object.keys(surfaces), ...Object.keys(overlays)] as Material[];

export default function FixturesPage() {
  return colors.map((color) => (
    <div key={color ?? 'none'} className="pg-row">
      {materials.flatMap((material) =>
        [false, true].map((pressed) => (
          <Chip
            key={`${material} ${pressed}`}
            color={color}
            material={material}
            defaultPressed={pressed}
            data-fixture={`${color ?? 'none'} ${material} ${pressed ? 'on' : 'off'}`}
          >
            Chip
          </Chip>
        )),
      )}
    </div>
  ));
}
