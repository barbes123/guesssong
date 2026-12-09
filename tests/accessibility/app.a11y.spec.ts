import { expect, test } from '@playwright/test';
import { expectNoAccessibilityViolations } from './a11y-utils';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem('host_auth', 'true');
  });

  await page.route('**/socket.io/**', (route) => route.abort());
});

const appViews = [
  { name: 'main application setup', path: '/' },
  { name: 'player display', path: '/display' },
  { name: 'leader display', path: '/leader' },
  { name: 'AI display', path: '/ai' },
];

for (const view of appViews) {
  test(`audits the ${view.name} view`, async ({ page }) => {
    await page.goto(view.path, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('body')).toBeVisible();
    await expectNoAccessibilityViolations(page);
  });
}

test('audits setup inputs and buttons after adding a player', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: /add player/i }).click();
  await expect(page.getByPlaceholder('Player 1')).toBeVisible();
  await expectNoAccessibilityViolations(page);
});

test('audits navigation after opening the start page', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.locator('button[title="Start Page"]').click();
  await expect(page.getByRole('heading').first()).toBeVisible();
  await expectNoAccessibilityViolations(page);
});

test('audits the reset confirmation dialog', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.locator('button[title="Reset Game"]').click();
  await expect(page.getByRole('heading', { name: /reset game/i })).toBeVisible();
  await expectNoAccessibilityViolations(page);
});

test('audits error and notification announcements', async ({ page }) => {
  await page.goto('/leader', { waitUntil: 'domcontentloaded' });
  await page.getByLabel('Password').fill('__invalid_accessibility_test_password__');
  await page.getByRole('button', { name: 'Login & Keep Screen On' }).click();
  await expect(page.getByRole('alert')).toHaveText('Invalid password');
  await expect(page.locator('[role="alert"], [role="status"], [aria-live]')).toHaveCount(1);
  await expectNoAccessibilityViolations(page);
});

test('audits Plotly charts when they are present', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const charts = page.locator('.js-plotly-plot, [data-testid="plotly-chart"]');

  test.skip(
    (await charts.count()) === 0,
    'No Plotly chart is currently rendered; add a chart or data-testid="plotly-chart" to enable this audit.',
  );

  await expectNoAccessibilityViolations(page, {
    include: ['.js-plotly-plot', '[data-testid="plotly-chart"]'],
  });
});
