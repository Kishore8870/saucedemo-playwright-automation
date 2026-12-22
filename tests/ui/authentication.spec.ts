
import { expect, test } from '@playwright/test';
import { env } from '../../src/utils/env';
import { invalidLogins, standardUser } from '../../src/utils/test-data';
import { LoginPage } from '../../src/pages/LoginPage';
import { InventoryPage } from '../../src/pages/InventoryPage';

test.describe('Authentication @regression', () => {
  test('TC-AUTH-01 valid user can log in @smoke', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(standardUser, env.password);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  for (const data of invalidLogins) {
    test(`${data.id} rejects ${data.title}`, async ({ page }) => {
      const loginPage = new LoginPage(page);

      await loginPage.goto();
      await loginPage.login(data.username, data.password ?? env.password);
      await expect(loginPage.error).toContainText(data.error);
      await expect(page).not.toHaveURL(/inventory\.html/);
    });
  }

  test('TC-AUTH-07 user can log out @smoke', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(standardUser, env.password);
    await inventoryPage.logout();

    await expect(loginPage.loginButton).toBeVisible();
  });

  test('TC-AUTH-08 inventory page is blocked without login', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await page.goto('/inventory.html');
    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.error).toContainText('when you are logged in');
  });
});
