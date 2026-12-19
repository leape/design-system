import { expect, test } from '@playwright/test';

/**
 * Property 2: for any --ds-tone, a Pill changes only border, background and text colour;
 * metrics, spacing and typography stay the same (Requirements 1.3, 2.6, 5.5).
 */
const METRICS = [
  'width',
  'height',
  'padding-top',
  'padding-right',
  'padding-bottom',
  'padding-left',
  'border-top-width',
  'border-right-width',
  'border-bottom-width',
  'border-left-width',
  'border-top-left-radius',
  'border-top-right-radius',
  'border-bottom-right-radius',
  'border-bottom-left-radius',
  'font-family',
  'font-size',
  'font-weight',
  'font-style',
  'line-height',
  'letter-spacing',
] as const;

const FIXTURES = ['outline-off', 'outline-on', 'filled-off', 'filled-on'] as const;

type Snapshot = {
  metrics: Record<string, string>;
  border: string;
  background: string;
  color: string;
};

type Sample = {
  index: string;
  tone: string;
  toneForeground: string;
  pill: Snapshot;
  expectedTone: string;
  expectedForeground: string;
};

test.beforeEach(async ({ page }) => {
  await page.goto('/#fixtures');
  await expect(page.locator('section[data-page="fixtures"]')).toBeVisible();
});

for (const fixture of FIXTURES) {
  test(`tone changes only colours: ${fixture}`, async ({ page }) => {
    const result = await page.evaluate(
      ({ fixture, metrics }) => {
        // Resolves an HSL channel string to the browser's computed rgb() form.
        const probe = document.createElement('span');
        document.body.append(probe);
        const rgb = (channels: string) => {
          probe.style.color = `hsl(${channels})`;
          return getComputedStyle(probe).color;
        };
        const snapshot = (element: Element) => {
          const style = getComputedStyle(element);
          return {
            metrics: Object.fromEntries(
              metrics.map((name) => [name, style.getPropertyValue(name)]),
            ),
            border: style.borderTopColor,
            background: style.backgroundColor,
            color: style.color,
          };
        };
        const wrappers = Array.from(document.querySelectorAll<HTMLElement>('[data-tone-index]'));
        const pillIn = (wrapper: Element) => {
          const pill = wrapper.querySelector(`[data-fixture="${fixture}"]`);
          if (!pill) throw new Error(`missing fixture ${fixture}`);
          return pill;
        };
        const reference = wrappers.find((wrapper) => wrapper.dataset.toneIndex === 'none');
        if (!reference) throw new Error('missing reference');
        const samples = wrappers
          .filter((wrapper) => wrapper !== reference)
          .map((wrapper) => ({
            index: wrapper.dataset.toneIndex ?? '',
            tone: wrapper.dataset.tone ?? '',
            toneForeground: wrapper.dataset.toneForeground ?? '',
            pill: snapshot(pillIn(wrapper)),
            expectedTone: rgb(wrapper.dataset.tone ?? ''),
            expectedForeground: rgb(wrapper.dataset.toneForeground ?? ''),
          }));
        probe.remove();
        return { reference: snapshot(pillIn(reference)), samples };
      },
      { fixture, metrics: [...METRICS] },
    );

    const reference: Snapshot = result.reference;
    const samples: Sample[] = result.samples;
    expect(samples).toHaveLength(12);
    const filledSurface = fixture !== 'outline-off';

    for (const sample of samples) {
      const label = `${fixture} tone #${sample.index} (${sample.tone})`;
      expect(sample.pill.metrics, label).toEqual(reference.metrics);
      expect(sample.pill.border, label).toBe(sample.expectedTone);
      if (filledSurface) {
        expect(sample.pill.background, label).toBe(sample.expectedTone);
        expect(sample.pill.color, label).toBe(sample.expectedForeground);
      } else {
        expect(sample.pill.background, label).toBe(reference.background);
        expect(sample.pill.color, label).toBe(reference.color);
      }
    }
  });
}
