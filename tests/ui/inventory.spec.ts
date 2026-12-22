import { expect, test } from '../../src/fixtures/test-fixtures';
import { products } from '../../src/utils/test-data';

test.describe('Inventory @regression', () => {
  test.beforeEach(async ({ loggedIn: _ }) => {});

  test('TC-INV-01 lists six products @smoke', async ({ inventoryPage }) => {
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test('TC-INV-02 every product has a name and a price', async ({ inventoryPage }) => {
    await expect(inventoryPage.names).toHaveText(Array(6).fill(/\S/));
    await expect(inventoryPage.prices).toHaveText(Array(6).fill(/^\$\d+\.\d{2}$/));
  });

  const priceSorts = [
    { id: 'TC-INV-03', option: 'lohi', label: 'price low to high', direction: 1 },
    { id: 'TC-INV-04', option: 'hilo', label: 'price high to low', direction: -1 },
  ] as const;

  for (const { id, option, label, direction } of priceSorts) {
    test(`${id} sorts by ${label}`, async ({ inventoryPage }) => {
      const before = await inventoryPage.priceValues();
      const expected = [...before].sort((a, b) => (a - b) * direction);
      await inventoryPage.sortBy(option);
      await expect.poll(() => inventoryPage.priceValues()).toEqual(expected);
    });
  }

  test('TC-INV-05 sorts by name in both directions', async ({ inventoryPage }) => {
    const sorted = (await inventoryPage.names.allTextContents()).sort();
    await inventoryPage.sortBy('za');
    await expect(inventoryPage.names).toHaveText([...sorted].reverse());
    await inventoryPage.sortBy('az');
    await expect(inventoryPage.names).toHaveText(sorted);
  });

  test('TC-INV-06 adds products and updates the badge @smoke', async ({ inventoryPage }) => {
    await inventoryPage.addToCart(products.backpack);
    await expect(inventoryPage.badge).toHaveText('1');
    await inventoryPage.addToCart(products.bikeLight);
    await expect(inventoryPage.badge).toHaveText('2');
  });

  test('TC-INV-07 removes a product and clears the badge', async ({ inventoryPage }) => {
    await inventoryPage.addToCart(products.backpack);
    await inventoryPage.remove(products.backpack);
    await expect(inventoryPage.badge).toBeHidden();
  });

  test('TC-INV-08 shows matching product details', async ({ page, inventoryPage }) => {
    const price = await inventoryPage
      .item(products.backpack)
      .getByTestId('inventory-item-price')
      .innerText();
    await inventoryPage.openProduct(products.backpack);
    await expect(page).toHaveURL(/inventory-item\.html/);
    await expect(inventoryPage.names).toHaveText(products.backpack);
    await expect(inventoryPage.prices).toHaveText(price);
  });
});
