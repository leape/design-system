import { expect, test, type Page } from '@playwright/test';

/** What moves over one round: distinct values of each animated property. */
async function motion(page: Page, level: string, variant: string, part: string) {
  await page.goto('/#loader');
  await page.evaluate(
    (value) => document.documentElement.setAttribute('data-motion', value),
    level,
  );
  await page.locator('[data-config]').getByRole('radio', { name: variant }).click();
  return page
    .locator(`[data-config-stage] ${part}`)
    .first()
    .evaluate((element) => {
      const style = getComputedStyle(element);
      const seen = { rotate: new Set(), translate: new Set(), opacity: new Set() };
      const [animation] = element.getAnimations();
      const duration = Number(animation?.effect?.getTiming().duration ?? 0);
      animation?.pause();
      for (let step = 0; step < 10; step++) {
        if (animation) animation.currentTime = (duration * step) / 10;
        seen.rotate.add(style.rotate);
        seen.translate.add(style.translate);
        seen.opacity.add(style.opacity);
      }
      const moves = (name: keyof typeof seen) => seen[name].size > 1;
      return { space: moves('rotate') || moves('translate'), fade: moves('opacity') };
    });
}

test('spinner turns at full, fades at reduced, stands still at off', async ({ page }) => {
  const levels = (level: string) => motion(page, level, 'spinner', '.ds-loader-ring');
  expect(await levels('full')).toEqual({ space: true, fade: false });
  expect(await levels('reduced')).toEqual({ space: false, fade: true });
  expect(await levels('off')).toEqual({ space: false, fade: false });
});

test('dots bounce at full, fade at reduced, stand still at off', async ({ page }) => {
  const levels = (level: string) => motion(page, level, 'dots', '.ds-loader-dot');
  expect(await levels('full')).toEqual({ space: true, fade: true });
  expect(await levels('reduced')).toEqual({ space: false, fade: true });
  expect(await levels('off')).toEqual({ space: false, fade: false });
});
