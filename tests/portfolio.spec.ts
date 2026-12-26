import { expect, test } from '@playwright/test';

test('mobile navigation supports keyboard use and restores focus', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const toggle = page.locator('button[aria-controls="site-sidebar"]');
  const sidebar = page.locator('#site-sidebar');
  const workLink = sidebar.getByRole('link', { name: 'Selected work' });

  await expect(sidebar).toBeHidden();
  await page.keyboard.press('Tab');
  await expect(
    page.getByRole('link', { name: 'Skip to content' }),
  ).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(toggle).toBeFocused();

  await page.keyboard.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(
    sidebar.getByRole('link', { name: /Michael Ferguson/ }),
  ).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(sidebar).toBeHidden();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();

  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await expect(workLink).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#work$/);
  await expect(sidebar).toBeHidden();
  await expect(toggle).toBeFocused();
});

test('a selected theme persists after reload', async ({ page }) => {
  await page.goto('/');
  const picker = page.getByRole('button', { name: 'Interface theme' });

  await picker.click();
  await page.getByRole('button', { name: 'Amethyst' }).click();
  await expect(page.locator('html')).toHaveAttribute(
    'data-portfolio-theme',
    'amethyst',
  );
  await expect(page.locator('html')).toHaveAttribute(
    'data-mako-theme',
    'amethyst',
  );

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute(
    'data-portfolio-theme',
    'amethyst',
  );
  await expect(page.locator('html')).toHaveAttribute(
    'data-mako-theme',
    'amethyst',
  );
  await picker.click();
  await expect(page.getByRole('button', { name: 'Amethyst' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
});

test('case studies can be filtered and expanded', async ({ page }) => {
  await page.goto('/');
  const work = page.locator('#work');
  const cards = work.locator('.project-card');
  const architecture = work.getByRole('button', { name: 'Architecture' });
  const delivery = work.getByRole('heading', {
    name: 'Engineering the delivery pipeline',
  });
  const modernization = cards.filter({
    has: page.getByRole('heading', { name: 'Modernizing enterprise systems' }),
  });

  await expect(cards).toHaveCount(4);
  await architecture.click();
  await expect(architecture).toHaveAttribute('aria-pressed', 'true');
  await expect(cards).toHaveCount(2);
  await expect(delivery).toHaveCount(0);
  await expect(
    work.getByRole('heading', { name: 'Building a cloud survey platform' }),
  ).toBeVisible();

  await modernization.getByRole('button', { name: 'View case study' }).click();
  const hideDetails = modernization.getByRole('button', {
    name: 'Hide details',
  });
  await expect(hideDetails).toHaveAttribute('aria-expanded', 'true');
  await expect(modernization.getByRole('listitem')).toHaveCount(3);
  await hideDetails.click();
  await expect(
    modernization.getByRole('button', { name: 'View case study' }),
  ).toHaveAttribute('aria-expanded', 'false');
  await expect(modernization.getByRole('listitem')).toHaveCount(0);

  await work.getByRole('button', { name: 'All', exact: true }).click();
  await expect(cards).toHaveCount(4);
  await expect(delivery).toBeVisible();
});
