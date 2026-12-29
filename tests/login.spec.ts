import { test, expect } from '../fixtures/fixtures';
import { USERS, PASSWORD } from '../test-data/users';
import { LOGIN_FAILURES } from '../test-data/login-failures';

test.describe('login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard_user logs in successfully', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login(USERS.standard, PASSWORD);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  // Data-driven: one test per case in test-data/login-failures.ts
  for (const failure of LOGIN_FAILURES) {
    test(`login fails: ${failure.name}`, async ({ page, loginPage }) => {
      await loginPage.login(failure.username, failure.password);

      await expect(loginPage.error).toHaveText(failure.error);
      await expect(page).not.toHaveURL(/inventory\.html/);
    });
  }
});
