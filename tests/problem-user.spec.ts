import { test, expect } from '../fixtures/fixtures';
import { USERS, PASSWORD } from '../test-data/users';
import { CUSTOMER } from '../test-data/customer';

/**
 * Bonus: tests that reveal the bugs of problem_user.
 * Each test runs for standard_user (must pass) and for problem_user.
 * For problem_user the bug is known, so the test is marked with test.fail():
 * it is reported as an "expected failure". If the bug is ever fixed, the test
 * "unexpectedly passes", and Playwright tells us to remove the mark.
 */
for (const user of [USERS.standard, USERS.problem]) {
  test.describe(`known problem_user bugs, logged in as ${user}`, () => {
    test.beforeEach(async ({ loginPage, inventoryPage }) => {
      await loginPage.goto();
      await loginPage.login(user, PASSWORD);
      await expect(inventoryPage.title).toHaveText('Products');
    });

    test('every product shows its own image', async ({ inventoryPage }) => {
      test.fail(user === USERS.problem, 'Known bug: problem_user sees the same image for all products');

      const sources = await inventoryPage.imageSources();

      expect(sources).toHaveLength(6);
      // Each product should have a different image, so there should be no repeated src
      expect(new Set(sources).size).toBe(sources.length);
    });

    test('checkout form keeps the values that were typed', async ({ checkoutInfoPage }) => {
      test.fail(user === USERS.problem, 'Known bug: problem_user typing in Last Name overwrites First Name');

      await checkoutInfoPage.goto();
      await checkoutInfoPage.fillInfo(CUSTOMER.firstName, CUSTOMER.lastName, CUSTOMER.postalCode);

      await expect(checkoutInfoPage.firstName).toHaveValue(CUSTOMER.firstName);
      await expect(checkoutInfoPage.lastName).toHaveValue(CUSTOMER.lastName);
      await expect(checkoutInfoPage.postalCode).toHaveValue(CUSTOMER.postalCode);
    });
  });
}
