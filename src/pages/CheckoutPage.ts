import type { Locator, Page } from '@playwright/test';
import type { Customer } from '../types/test-types';

export class CheckoutPage {
  readonly error: Locator;
  readonly itemPrices: Locator;
  readonly subtotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly completeHeader: Locator;

  constructor(private readonly page: Page) {
    this.error = page.getByTestId('error');
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.subtotal = page.getByTestId('subtotal-label');
    this.tax = page.getByTestId('tax-label');
    this.total = page.getByTestId('total-label');
    this.completeHeader = page.getByTestId('complete-header');
  }

  async fillDetails({ firstName, lastName, postalCode }: Customer) {
    await this.page.getByTestId('firstName').fill(firstName);
    await this.page.getByTestId('lastName').fill(lastName);
    await this.page.getByTestId('postalCode').fill(postalCode);
    await this.page.getByTestId('continue').click();
  }

  /** Reads the number after "$" in a summary label. */
  async amount(label: Locator): Promise<number> {
    const text = await label.innerText();
    return Number(text.split('$')[1]);
  }

  async finish() {
    await this.page.getByTestId('finish').click();
  }

  async cancel() {
    await this.page.getByTestId('cancel').click();
  }
}
