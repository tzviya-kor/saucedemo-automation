import { type Page, type Locator } from '@playwright/test';
import { parsePrice } from '../utils/price';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

/** The products page (inventory.html). */
export class InventoryPage {
  readonly title: Locator;
  readonly sortSelect: Locator;
  readonly activeSortOption: Locator;
  readonly items: Locator;
  readonly itemPrices: Locator;
  readonly productImages: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByTestId('title');
    this.sortSelect = page.getByTestId('product-sort-container');
    this.activeSortOption = page.getByTestId('active-option');
    this.items = page.getByTestId('inventory-item');
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.productImages = this.items.locator('img');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
  }

  async goto() {
    await this.page.goto('/inventory.html');
  }

  async sortBy(option: SortOption) {
    await this.sortSelect.selectOption(option);
  }

  /** The prices of all products, in the order they are shown. */
  async prices(): Promise<number[]> {
    const texts = await this.itemPrices.allTextContents();
    return texts.map(parsePrice);
  }

  /** One product card, found by its name. */
  item(productName: string): Locator {
    return this.items.filter({ hasText: productName });
  }

  async priceOf(productName: string): Promise<number> {
    return parsePrice(await this.item(productName).getByTestId('inventory-item-price').innerText());
  }

  async addToCart(productName: string) {
    await this.item(productName).getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeFromCart(productName: string) {
    await this.item(productName).getByRole('button', { name: 'Remove' }).click();
  }

  async openCart() {
    await this.cartLink.click();
  }

  /** The image address (src) of every product. */
  async imageSources(): Promise<string[]> {
    const sources: string[] = [];
    for (const img of await this.productImages.all()) {
      sources.push((await img.getAttribute('src')) ?? '');
    }
    return sources;
  }
}
