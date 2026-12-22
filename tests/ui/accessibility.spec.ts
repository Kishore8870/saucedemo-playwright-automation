import AxeBuilder from '@axe-core/playwright';
import type { Page, TestInfo } from '@playwright/test';
import { expect, test } from '../../src/fixtures/test-fixtures';

async function expectNoViolations(page: Page, testInfo: TestInfo) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  await testInfo.attach('axe-violations.json', {
    body: JSON.stringify(violations, null, 2),
    contentType: 'application/json',
  });
  const summary = violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length} element(s)`);
  expect(summary).toEqual([]);
}

/* eslint-disable playwright/expect-expect -- the assertion is inside expectNoViolations */
test.describe('Accessibility @a11y @regression', () => {
  test('TC-A11Y-01 login page', async ({ page, loginPage }, testInfo) => {
    await loginPage.goto();
    await expect(loginPage.loginButton).toBeVisible();
    await expectNoViolations(page, testInfo);
  });

  test('TC-A11Y-02 inventory page', async ({ loggedIn: _, page }, testInfo) => {
    await expectNoViolations(page, testInfo);
  });

  test('TC-A11Y-03 cart page', async ({ loggedIn: _, page, inventoryPage }, testInfo) => {
    await inventoryPage.openCart();
    await expect(page).toHaveURL(/cart\.html/);
    await expectNoViolations(page, testInfo);
  });

  test('TC-A11Y-04 checkout page', async ({
    loggedIn: _,
    page,
    inventoryPage,
    cartPage,
  }, testInfo) => {
    await inventoryPage.openCart();
    await cartPage.checkout();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expectNoViolations(page, testInfo);
  });
});
