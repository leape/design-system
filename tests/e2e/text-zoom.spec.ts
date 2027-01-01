import { expect, test } from '@playwright/test';

/**
 * Requirement 6.4: text enlarged to 200 % is not clipped. Every DS element that clips its
 * overflow (overflow hidden/clip) must still fit its content, and no DS element's own text
 * runs out of its box (it would overlap its neighbours).
 */
test.use({ viewport: { width: 390, height: 844 } });

test('no ds-* element clips or overflows its content at 200 % text size', async ({ page }) => {
  await page.goto('/#all');
  await expect(page.locator('section[data-page="button"]')).toBeVisible();
  // Toasts are part of the check too
  await page.getByRole('button', { name: 'Show toast', exact: true }).click();
  await page.getByRole('button', { name: 'Show destructive toast', exact: true }).click();
  await expect(page.locator('.ds-toast')).toHaveCount(2);
  // The index page has no CSP, so a test stylesheet may be added here
  await page.addStyleTag({ content: 'html { font-size: 200% }' });
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).fontSize)).toBe(
    '32px',
  );

  const problems = await page.evaluate(() => {
    const clips = (value: string) => value === 'hidden' || value === 'clip';
    const hasOwnText = (element: Element) =>
      [...element.childNodes].some(
        (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim(),
      );
    const describe = (element: Element) =>
      `${element.tagName.toLowerCase()}.${[...element.classList].join('.')}`;
    return [...document.querySelectorAll<HTMLElement>('[class*="ds-"]')]
      .filter((element) => !element.matches('.ds-visually-hidden, .ds-link-hint, .ds-loader-label'))
      .flatMap((element) => {
        const style = getComputedStyle(element);
        const wider = element.scrollWidth > element.clientWidth + 1;
        const taller = element.scrollHeight > element.clientHeight + 1;
        const found: string[] = [];
        if ((clips(style.overflowX) && wider) || (clips(style.overflowY) && taller)) {
          found.push(`clipped: ${describe(element)}`);
        }
        // Inline elements report clientWidth 0; only block-level boxes are compared
        if (hasOwnText(element) && element.clientWidth > 0 && wider) {
          found.push(`text overflows: ${describe(element)}`);
        }
        return found;
      });
  });
  expect(problems).toEqual([]);
});
