import { expect, test } from '@playwright/test';

type CspWindow = Window & { __cspViolations: string[] };

/**
 * Requirements 7.2-7.4: every component renders and works on the strict-CSP page without a
 * violation, including the modal scroll lock of Dialog and Sheet (design.md D5) and Toast.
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
  await page.locator('[data-page="radio-group"] [role="radio"]').nth(1).click();

  // Overlays: open and close Dialog and Sheet (scroll lock), show a Toast.
  const html = page.locator('html');
  await page.getByRole('button', { name: 'Open dialog', exact: true }).click();
  await expect(page.getByRole('dialog', { name: 'Delete entry?' })).toBeVisible();
  await expect(html).toHaveClass(/\bds-scroll-locked\b/);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(html).not.toHaveClass(/\bds-scroll-locked\b/);

  await page.getByRole('button', { name: 'Open sheet', exact: true }).click();
  await expect(page.getByRole('dialog', { name: 'Sort entries' })).toBeVisible();
  await expect(html).toHaveClass(/\bds-scroll-locked\b/);
  await page.getByRole('button', { name: 'Done', exact: true }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(html).not.toHaveClass(/\bds-scroll-locked\b/);

  await page.getByRole('button', { name: 'View options', exact: true }).click();
  await expect(page.getByRole('dialog', { name: 'View options' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);

  await page.getByRole('button', { name: 'Show toast', exact: true }).click();
  await expect(page.locator('.ds-toast')).toBeVisible();

  // Theme and motion back to other values after the overlays
  await page.getByTestId('theme-select').selectOption('light');
  await page.getByTestId('motion-select').selectOption('off');

  const violations = await page.evaluate(() => (window as unknown as CspWindow).__cspViolations);
  expect(violations).toEqual([]);
  expect(consoleViolations).toEqual([]);
  expect(await page.locator('style').count()).toBe(0);
});
