import { type Page, type Locator } from '@playwright/test';

/** The last checkout page (checkout-complete.html). */
export class CheckoutCompletePage {
  readonly header: Locator;

  constructor(private readonly page: Page) {
    this.header = page.getByTestId('complete-header');
  }
}
