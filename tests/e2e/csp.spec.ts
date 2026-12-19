import { expect, test } from '@playwright/test';

type CspWindow = Window & { __cspViolations: string[] };

/**
 * Requirement 7.4: every component renders on the strict-CSP page without a violation.
 * Overlay interactions are added with the overlay components.
 */
test('strict CSP page renders all components without violations', async ({ page }) => {
  const consoleViolations: string[] = [];
  page.on('console', (message) => {
    if (message.text().includes('Content Security Policy')) consoleViolations.push(message.text());
  });
  await page.addInitScript(() => {
    const target = window as unknown as CspWindow;
    target.__cspViolations = [];
    document.addEventListener('securitypolicyviolation', (event) => {
      target.__cspViolations.push(`${event.violatedDirective}: ${event.blockedURI}`);
    });
  });

  await page.goto('/csp.html');
  const main = page.locator('main[data-pages]');
  await expect(main).toBeVisible();
  const ids = ((await main.getAttribute('data-pages')) ?? '').split(' ').filter(Boolean);
  expect(ids.length).toBeGreaterThan(0);
  for (const id of ids) {
    await expect(page.locator(`section[data-page="${id}"]`)).toBeVisible();
  }

  // Exercise inline-style paths (tone, segment geometry) and the theme/motion switches.
  await page.getByTestId('theme-select').selectOption('dark');
  await page.getByTestId('motion-select').selectOption('reduced');
  await page.locator('[data-page="pill"] .ds-pill').first().click();
  await page.locator('[data-page="switch"] [role="switch"]').first().click();
  await page.locator('[data-page="segmented-control"] [role="radio"]').first().click();

  const violations = await page.evaluate(() => (window as unknown as CspWindow).__cspViolations);
  expect(violations).toEqual([]);
  expect(consoleViolations).toEqual([]);
  expect(await page.locator('style').count()).toBe(0);
});
