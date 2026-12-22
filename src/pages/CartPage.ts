import type { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly items: Locator;

  constructor(private readonly page: Page) {
    this.items = page.getByTestId('inventory-item');
  }

  item(name: string): Locator {
    return this.items.filter({ hasText: name });
  }

  async remove(name: string) {
    await this.item(name).getByRole('button', { name: 'Remove' }).click();
  }

  async continueShopping() {
    await this.page.getByTestId('continue-shopping').click();
  }

  async checkout() {
    await this.page.getByTestId('checkout').click();
  }
}
