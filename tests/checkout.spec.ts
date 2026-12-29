import { test, expect } from '../fixtures/fixtures';
import { CUSTOMER } from '../test-data/customer';

const PRODUCTS = ['Sauce Labs Backpack', 'Sauce Labs Fleece Jacket'];


test('E2E purchase: item total matches the selected products, order completes', async ({
  loggedIn,
  page,
  inventoryPage,
  cartPage,
  checkoutInfoPage,
  checkoutOverviewPage,
  checkoutCompletePage,
}) => {
  // 1. Choose products, and remember their prices as shown in the catalog
  let expectedTotal = 0;
  for (const product of PRODUCTS) {
    expectedTotal += await inventoryPage.priceOf(product);
    await inventoryPage.addToCart(product);
  }
  await expect(inventoryPage.cartBadge).toHaveText(String(PRODUCTS.length));

  // 2. Cart
  await inventoryPage.openCart();
  await expect(cartPage.items).toHaveCount(PRODUCTS.length);
  await cartPage.checkout();

  // 3. Shipping details
  await checkoutInfoPage.fillInfo(CUSTOMER.firstName, CUSTOMER.lastName, CUSTOMER.postalCode);
  await checkoutInfoPage.continueToOverview();

  // 4. Overview: the item total must equal the sum of the selected products' prices
  await expect(checkoutOverviewPage.items).toHaveCount(PRODUCTS.length);
  expect(await checkoutOverviewPage.itemTotal()).toBeCloseTo(expectedTotal, 2);
  await checkoutOverviewPage.finish();

  // 5. Confirmation
  await expect(page).toHaveURL(/checkout-complete\.html/);
  await expect(checkoutCompletePage.header).toHaveText('Thank you for your order!');
});
