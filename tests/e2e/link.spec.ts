import { expect, test } from '@playwright/test';

test('external links name the new tab, React and CSS only', async ({ page }) => {
  await page.goto('/#link');
  const links = page.locator('section[data-page="link"] a[target="_blank"]');
  await expect(links).toHaveCount(2);
  await expect(links.nth(0)).toHaveAccessibleName('external link (opens in a new tab)');
  await expect(links.nth(1)).toHaveAccessibleName('external (opens in a new tab)');
});

test('the arrow never wraps to a line of its own', async ({ page }) => {
  await page.goto('/#link');
  const link = page.getByRole('link', { name: 'internal targets' });
  const orphaned = await link.evaluate((element) => {
    const paragraph = element.closest('p')!;
    const svg = element.querySelector('svg')!;
    const word = document.createRange();
    const text = element.firstChild!;
    word.setStart(text, text.textContent!.lastIndexOf('targets'));
    word.setEnd(text, text.textContent!.length);
    const widths: number[] = [];
    for (let width = 60; width <= 400; width += 2) {
      paragraph.style.width = `${width}px`;
      if (svg.getBoundingClientRect().top > word.getBoundingClientRect().bottom) widths.push(width);
    }
    return widths;
  });
  expect(orphaned).toEqual([]);
});

test('hover colours the underline with the tone and keeps the text colour', async ({ page }) => {
  await page.goto('/#link');
  await page.getByLabel('tone').selectOption('violet');
  const link = page.locator('[data-config-stage] a');
  const textColor = await link.evaluate((element) => getComputedStyle(element).color);
  await expect(link).toHaveCSS('text-decoration-thickness', '1px');
  await link.hover();
  await expect(link).toHaveCSS('text-decoration-thickness', '2px');
  await expect(link).toHaveCSS('text-decoration-color', 'rgb(109, 44, 221)');
  await expect(link).toHaveCSS('color', textColor);
});
