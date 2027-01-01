import { expect, test } from '@playwright/test';
import { pages } from '../../playground/registry.js';

const listed = pages.filter((page) => !page.hidden);

test('the overview shows every component with a preview and links to it', async ({ page }) => {
  await page.goto('/');
  const tiles = page.locator('[data-start] .pg-tile');
  await expect(tiles).toHaveCount(listed.length);
  for (const { id, title } of listed) {
    const tile = tiles.filter({ has: page.locator(`a[href="#${id}"]`) });
    await expect(tile, title).toHaveCount(1);
    await expect(tile.locator('[inert] > *').first(), `${title}: preview`).toBeVisible();
  }
  await page.getByRole('main').getByRole('link', { name: 'Popover' }).click();
  await expect(page.locator('section[data-page="popover"]')).toBeVisible();
});

test('every example on every page has its own code', async ({ page }) => {
  for (const { id } of listed) {
    await page.goto(`/#${id}`);
    await expect(page.locator(`section[data-page="${id}"]`)).toBeVisible();
    const examples = await page.locator('[data-example]').count();
    expect(examples + (await page.locator('[data-config]').count()), id).toBeGreaterThan(0);
    await expect(page.getByRole('button', { name: /^Show code: / }), id).toHaveCount(examples);
  }
});

test('shows and copies the source of one variant', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/#popover');
  const variants = page.locator('.pg-demo').filter({ hasText: 'Placement' });
  await variants.getByRole('button', { name: 'Show code: top' }).click();
  const code = variants.getByRole('group', { name: 'Code: top' }).locator('pre');
  await expect(code).toContainText('<PopoverContent side="top" aria-label="Placed top">');
  await expect(code).not.toContainText('left');

  await variants.getByRole('button', { name: 'Copy code: top' }).click();
  await expect(variants.getByRole('status').filter({ hasText: 'Copied' })).toHaveCount(1);
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(await code.textContent());

  // Another variant replaces the panel, the same button closes it
  await variants.getByRole('button', { name: 'Show code: left' }).click();
  await expect(variants.locator('pre')).toHaveCount(1);
  await expect(variants.locator('pre')).toContainText('side="left"');
  await variants.getByRole('button', { name: 'Show code: left' }).click();
  await expect(variants.locator('pre')).toHaveCount(0);
});

test('the configurator changes preview and code together', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/#button');
  const config = page.getByRole('group', { name: 'Configure Button' });
  const button = config.locator('[data-config-stage] button');
  const code = config.locator('pre');
  await expect(code).toContainText('return <Button>New entry</Button>;');

  await config.getByLabel('variant').selectOption('outline');
  await config.getByRole('radio', { name: 'sm' }).click();
  await config.getByRole('switch', { name: 'disabled' }).click();
  await config.getByLabel('Text').fill('Save');
  await expect(button).toHaveClass(/ds-button--outline ds-button--sm/);
  await expect(button).toBeDisabled();
  await expect(button).toHaveText('Save');
  await expect(code).toContainText('<Button variant="outline" size="sm" disabled>');

  await config.getByRole('button', { name: 'Copy code: Button' }).click();
  await expect(config.getByRole('status')).toHaveText('Copied');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(await code.textContent());
});

test('the configurator covers lists and composed components', async ({ page }) => {
  await page.goto('/#segmented-control');
  const config = page.locator('[data-config]');
  const stage = config.locator('[data-config-stage]');
  await config.getByRole('radio', { name: '2' }).click();
  await expect(stage.getByRole('radio')).toHaveCount(2);
  await expect(config.locator('pre')).not.toContainText('month');

  await page.goto('/#tooltip');
  await config.getByLabel('side').selectOption('right');
  await expect(config.locator('pre')).toContainText('<TooltipContent side="right">');
  await stage.getByRole('button', { name: 'Share' }).hover();
  await expect(page.locator('.ds-tooltip[data-state][data-side="right"]')).toBeVisible();

  // Links in the preview stay on the page
  await page.goto('/#tab-bar');
  await stage.getByRole('link', { name: 'Calendar' }).click();
  await expect(page).toHaveURL(/#tab-bar$/);
});

test('renders the component docs with working section links', async ({ page }) => {
  await page.goto('/#link');
  const docs = page.locator('.pg-docs');
  await expect(docs.getByRole('heading', { name: 'Props' })).toBeVisible();
  await docs.getByRole('link', { name: 'CSS only' }).click();
  await expect(docs.getByRole('heading', { name: 'CSS only' })).toBeInViewport();
  await expect(page.locator('section[data-page="link"]')).toBeVisible();
});

test('pages do not scroll sideways on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  // Tooltip is left out: its CSS-only examples have no collision handling
  for (const hash of ['', ...listed.map(({ id }) => id).filter((id) => id !== 'tooltip')]) {
    await page.goto(`/#${hash}`);
    await expect(page.getByRole('main')).not.toBeEmpty();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, hash || 'overview').toBe(0);
  }
});
