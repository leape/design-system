import { expect, test, type Page } from '@playwright/test';

/** Heights of docs/sizes.md; the same name means the same height in every component. */
const HEIGHTS = { xs: 28, sm: 36, md: 44, lg: 52 } as const;
const COMPONENTS: [classes: string, steps: (keyof typeof HEIGHTS)[]][] = [
  ['ds-badge ds-badge', ['xs', 'sm', 'md']],
  ['ds-chip ds-chip', ['xs', 'sm', 'md']],
  ['ds-button ds-button', ['sm', 'md', 'lg']],
  ['ds-button ds-button--icon ds-button', ['sm', 'md', 'lg']],
];
const FIXED: [classes: string, height: number][] = [
  ['ds-switch', 24],
  ['ds-checkbox', 20],
  ['ds-radio-group-item', 20],
];
const cases = COMPONENTS.flatMap(([classes, steps]) =>
  steps.map((step) => [`${classes}--${step}`, HEIGHTS[step]] as [string, number]),
).concat(FIXED);

/** Shows only the given markup, with room around it. */
async function show(page: Page, html: string) {
  await page.goto('/');
  await page.evaluate((markup) => {
    document.body.innerHTML = `<div style="padding: 100px">${markup}</div>`;
  }, html);
}

/** Height of the area in which a press on the vertical centre line reaches the element. */
const pressHeight = (page: Page) =>
  page.locator('#target').evaluate((element) => {
    const { left, width, top, height } = element.getBoundingClientRect();
    const hits = (y: number) =>
      element.contains(document.elementFromPoint(left + width / 2, top + height / 2 + y));
    let count = 0;
    for (let y = -59.5; y < 60; y++) if (hits(y)) count++;
    return count;
  });

for (const touch of [false, true]) {
  test.describe(touch ? 'touch' : 'mouse', () => {
    test.use({ hasTouch: touch, isMobile: touch });
    const minimum = touch ? 44 : 36;

    test('visible height follows the shared scale, hit area has a minimum', async ({ page }) => {
      for (const [classes, height] of cases) {
        await show(page, `<button id="target" class="${classes}">A</button>`);
        const box = (await page.locator('#target').boundingBox())!;
        expect(box.height, classes).toBe(height);
        if (classes.includes('ds-badge')) continue;
        // The browser rounds to whole pixels at the edge
        const excess = (await pressHeight(page)) - Math.max(height, minimum);
        expect([0, 1], classes).toContain(excess);
      }
    });
  });
}

test.describe('neighbours on touch', () => {
  test.use({ hasTouch: true, isMobile: true });

  test('with the documented gap a press on a visible control never reaches its neighbour', async ({
    page,
  }) => {
    for (const [step, gap] of [
      ['xs', 8],
      ['sm', 4],
    ] as const) {
      const chip = `<button class="ds-chip ds-chip--${step}">A longer label</button>`;
      await show(page, `<div style="display: grid; gap: ${gap}px">${chip.repeat(3)}</div>`);
      const correct = await page.locator('.ds-chip').evaluateAll((chips) =>
        chips.every((element) => {
          const { left, width, top, bottom } = element.getBoundingClientRect();
          return [top + 1.5, bottom - 1.5].every((y) =>
            element.contains(document.elementFromPoint(left + width / 2, y)),
          );
        }),
      );
      expect(correct, step).toBe(true);
    }
  });
});
