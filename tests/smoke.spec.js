import { test, expect } from '@playwright/test';

test('Open ParaBank Home Page', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/ParaBank/);
});