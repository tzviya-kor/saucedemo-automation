import { test, expect } from '../fixtures/fixtures';

/**
 * Bonus: visual comparison of one screen (the products page).
 * The first run saves a reference screenshot ("baseline").
 * Every later run takes a new screenshot and compares it with the baseline, pixel by pixel.
 * If something on the screen changed (layout, colors, images), the test fails and the
 * HTML report shows the expected image, the actual image and the difference.
 */
test('products page looks the same as the approved screenshot', async ({ loggedIn, page, inventoryPage }) => {
  // The reference screenshots were created on macOS. CI runs on Linux, where fonts render
  // differently, so the comparison would always fail there. GitHub sets CI=true automatically.
  test.skip(!!process.env.CI, 'Reference screenshots were created on macOS; CI runs on Linux');

  await expect(inventoryPage.title).toHaveText('Products');

  await expect(page).toHaveScreenshot('products-page.png', { fullPage: true });
});
