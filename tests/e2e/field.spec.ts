import { expect, test } from '@playwright/test';

test('shows the error after a failed submit and removes it again', async ({ page }) => {
  await page.goto('/#field');
  const form = page.locator('form');
  const input = form.getByRole('textbox', { name: 'Name' });
  await form.getByRole('button', { name: 'Save' }).click();
  await expect(input).toBeFocused();
  await expect(input).toHaveAttribute('aria-invalid', 'true');
  await expect(input).toHaveAccessibleDescription('Shown to everyone in the list. Enter a name.');
  await expect(form.locator('.ds-field-error')).toBeVisible();

  await input.fill('Ada');
  await input.press('Enter');
  await expect(form.locator('.ds-field-error')).toHaveCount(0);
  await expect(input).toHaveAccessibleDescription('Shown to everyone in the list.');
});
