import { expect, test } from '../../src/fixtures/test-fixtures';
import { customer, products } from '../../src/utils/test-data';

test.describe('Checkout @regression', () => {
  test.beforeEach(async ({ loggedIn: _, inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(products.backpack);
    await inventoryPage.addToCart(products.bikeLight);
    await inventoryPage.openCart();
    await cartPage.checkout();
  });

  test('TC-CHK-01 completes an order @smoke', async ({ page, checkoutPage, inventoryPage }) => {
    await checkoutPage.fillDetails(customer);
    await checkoutPage.finish();
    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    await expect(inventoryPage.badge).toBeHidden();
  });

  const requiredFields = [
    { id: 'TC-CHK-02', field: 'firstName', message: 'First Name is required' },
    { id: 'TC-CHK-03', field: 'lastName', message: 'Last Name is required' },
    { id: 'TC-CHK-04', field: 'postalCode', message: 'Postal Code is required' },
  ] as const;

  for (const { id, field, message } of requiredFields) {
    test(`${id} requires ${field}`, async ({ checkoutPage }) => {
      await checkoutPage.fillDetails({ ...customer, [field]: '' });
      await expect(checkoutPage.error).toContainText(message);
    });
  }

  test('TC-CHK-05 summary lists the ordered items', async ({ cartPage, checkoutPage }) => {
    await checkoutPage.fillDetails(customer);
    await expect(cartPage.items).toHaveCount(2);
    await expect(cartPage.item(products.backpack)).toBeVisible();
    await expect(cartPage.item(products.bikeLight)).toBeVisible();
  });

  test('TC-CHK-06 totals add up', async ({ checkoutPage }) => {
    await checkoutPage.fillDetails(customer);
    await expect(checkoutPage.itemPrices).toHaveCount(2);
    const prices = await checkoutPage.itemPrices.allTextContents();
    const sum = prices.reduce((acc, text) => acc + Number(text.replace('$', '')), 0);
    const subtotal = await checkoutPage.amount(checkoutPage.subtotal);
    const tax = await checkoutPage.amount(checkoutPage.tax);
    const total = await checkoutPage.amount(checkoutPage.total);
    expect(subtotal).toBeCloseTo(sum, 2);
    expect(total).toBeCloseTo(subtotal + tax, 2);
  });

  test('TC-CHK-07 cancel on details page returns to cart', async ({ page, checkoutPage }) => {
    await checkoutPage.cancel();
    await expect(page).toHaveURL(/cart\.html/);
  });

  test('TC-CHK-08 cancel on summary page returns to products', async ({ page, checkoutPage }) => {
    await checkoutPage.fillDetails(customer);
    await checkoutPage.cancel();
    await expect(page).toHaveURL(/inventory\.html/);
  });
});
