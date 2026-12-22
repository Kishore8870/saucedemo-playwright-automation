import { expect, test } from '../../src/fixtures/test-fixtures';
import { products } from '../../src/utils/test-data';

test.describe('Cart @regression', () => {
  test.beforeEach(async ({ loggedIn: _, inventoryPage }) => {
    await inventoryPage.addToCart(products.backpack);
    await inventoryPage.addToCart(products.bikeLight);
    await inventoryPage.openCart();
  });

  test('TC-CART-01 shows the selected products @smoke', async ({ cartPage }) => {
    await expect(cartPage.items).toHaveCount(2);
    await expect(cartPage.item(products.backpack)).toBeVisible();
    await expect(cartPage.item(products.bikeLight)).toBeVisible();
  });

  test('TC-CART-02 shows quantity and price', async ({ cartPage }) => {
    const row = cartPage.item(products.backpack);
    await expect(row.getByTestId('item-quantity')).toHaveText('1');
    await expect(row.getByTestId('inventory-item-price')).toHaveText('$29.99');
  });

  test('TC-CART-03 removes an item', async ({ cartPage, inventoryPage }) => {
    await cartPage.remove(products.backpack);
    await expect(cartPage.items).toHaveCount(1);
    await expect(inventoryPage.badge).toHaveText('1');
  });

  test('TC-CART-04 continue shopping returns to products', async ({ page, cartPage }) => {
    await cartPage.continueShopping();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('TC-CART-05 proceeds to checkout', async ({ page, cartPage }) => {
    await cartPage.checkout();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });
});
