import { type Page, type Locator } from '@playwright/test';
import { parsePrice } from '../utils/price';

/** Checkout step two: "Overview" (items, item total, tax, total). */
export class CheckoutOverviewPage {
  readonly items: Locator;
  readonly itemTotalLabel: Locator;
  readonly finishButton: Locator;

  constructor(private readonly page: Page) {
    this.items = page.getByTestId('inventory-item');
    this.itemTotalLabel = page.getByTestId('subtotal-label');
    this.finishButton = page.getByTestId('finish');
  }

  /** The "Item total" shown on the page, as a number. */
  async itemTotal(): Promise<number> {
    return parsePrice(await this.itemTotalLabel.innerText());
  }

  async finish() {
    await this.finishButton.click();
  }
}
