import { test, expect } from '@playwright/test';

const sections = [
  { id: 'dice-roll', heading: 'Dice Roll' },
  { id: 'lucky-one', heading: 'Lucky one' },
  { id: 'prize-raffle', heading: 'Prize Raffle' },
  { id: 'random-teams', heading: 'Random Teams' },
  { id: 'shuffle-order', heading: 'Shuffle order' },
];

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('app shell renders', async ({ page }) => {
  await expect(page).toHaveTitle('Rafflr');
  await expect(page.locator('fluent-button')).toBeVisible();
});

test('menu toggles via the Menu button', async ({ page }) => {
  const menuList = page.locator('.menu-list');
  await expect(menuList).toBeHidden();
  await page.locator('fluent-button').click();
  await expect(menuList).toBeVisible();
  await page.locator('fluent-button').click();
  await expect(menuList).toBeHidden();
});

test('navigates between sections via the menu', async ({ page }) => {
  for (const section of sections) {
    await page.locator('fluent-button').click();
    await expect(page.locator('.menu-list')).toBeVisible();
    await page.locator(`fluent-menu-item#${section.id}`).click();
    await expect(page.locator(`${section.id} h1`)).toHaveText(section.heading);
    await expect(page.locator('.menu-list')).toBeHidden();
  }
});

test('dice roll produces a result panel', async ({ page }) => {
  await page.locator('fluent-button').click();
  await page.locator('fluent-menu-item#dice-roll').click();

  const input = page.locator('input[name="Dice Setup"]');
  await input.fill('1D6');
  await input.dispatchEvent('change');
  await page.getByRole('button', { name: 'Roll Dices' }).click();

  await expect(page.locator('result-panel')).toHaveCount(1, { timeout: 15000 });
});

test('direct URL renders the requested section', async ({ page }) => {
  await page.goto('/shuffle-order');
  await expect(page.locator('shuffle-order h1')).toHaveText('Shuffle order');
});
