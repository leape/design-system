import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/#select');
});

test('has the same height as Input and mutes the placeholder', async ({ page }) => {
  const select = page.getByLabel('City', { exact: true });
  expect((await select.boundingBox())!.height).toBe(44);
  const color = () => select.evaluate((element) => getComputedStyle(element).color);
  const muted = await color();
  await select.selectOption('berlin');
  expect(await color()).not.toBe(muted);
});

test('keeps a long choice on one line', async ({ page }) => {
  const select = page.getByLabel('Sort by', { exact: true });
  await select.evaluate((element: HTMLSelectElement) => {
    element.parentElement!.style.width = '11rem';
    element.options[0]!.textContent = 'Newest entries of the whole archive first';
  });
  const box = (await select.boundingBox())!;
  expect([box.width, box.height]).toEqual([176, 44]);
});

test('opens the styled list, chooses with mouse and keyboard', async ({ page }) => {
  const select = page.getByLabel('Sort by', { exact: true });
  await select.click();
  const oldest = select.getByRole('option', { name: 'Oldest first' });
  await expect(oldest).toBeVisible();
  const surface = await select.evaluate((element) => {
    const style = getComputedStyle(element, '::picker(select)');
    return [style.appearance, style.borderTopLeftRadius];
  });
  expect(surface[0]).toBe('base-select');
  expect(surface[1]).not.toBe('0px');
  await oldest.click();
  await expect(select).toHaveValue('oldest');

  await select.press('Space');
  await expect(oldest).toBeVisible();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(select).toHaveValue('title');
  await expect(select).toBeFocused();
});

test('inside a dialog: usable, and Escape closes only the list', async ({ page }) => {
  await page.getByRole('button', { name: 'Dialog with select', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Move entry' });
  const select = dialog.getByLabel('Folder');
  await select.click();
  await select.getByRole('option', { name: 'Archive' }).click();
  await expect(select).toHaveValue('archive');
  await expect(dialog).toBeVisible();

  await select.click();
  await expect(select.getByRole('option', { name: 'Inbox' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(select.getByRole('option', { name: 'Inbox' })).toBeHidden();
  await expect(dialog).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
});

test.describe('touch', () => {
  test.use({ hasTouch: true, isMobile: true });
  test('keeps the system list', async ({ page }) => {
    await expect(page.getByLabel('Sort by', { exact: true })).toHaveCSS('appearance', 'none');
  });
});
