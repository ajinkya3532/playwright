import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://qa-account.simplifysandbox.net/');

  await page.locator('#username').click();
  await page.locator('#username').fill('admin');

  await page.locator('#password').click();
  await page.locator('#password').fill('Admin@Simplify');

  await page.locator('#sign-in').click();
});
