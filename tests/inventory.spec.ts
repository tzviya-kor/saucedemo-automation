import { test, expect } from '../fixtures/fixtures';

test.describe('catalog and cart', () => {
  test('sorting by price (high to low) sorts the product list', async ({ loggedIn, inventoryPage }) => {
    await inventoryPage.sortBy('hilo');
    // Wait until the page shows the new sort before reading the prices
    await expect(inventoryPage.activeSortOption).toHaveText('Price (high to low)');

    const prices = await inventoryPage.prices();
    const expected = [...prices].sort((a, b) => b - a);

    expect(prices).toHaveLength(6);
    expect(prices).toEqual(expected);
  });

  test('cart counter updates when adding and removing products', async ({ loggedIn, inventoryPage }) => {
    await expect(inventoryPage.cartBadge).toBeHidden();

    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.removeFromCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });
});
