import { type Page, type Locator } from '@playwright/test';
import { USERS, PASSWORD } from '../test-data/users';

export class LoginPage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly error: Locator;

  constructor(private readonly page: Page) {
    this.username = page.getByTestId('username');
    this.password = page.getByTestId('password');
    this.loginButton = page.getByTestId('login-button');
    this.error = page.getByTestId('error');
  }

  async goto() {
    await this.page.goto('/');
  }

  async login(username: string, password: string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }

  /** Opens the login page, logs in as standard_user, and waits for the products page. */
  async loginAsStandardUser() {
    await this.goto();
    await this.login(USERS.standard, PASSWORD);
    await this.page.waitForURL('**/inventory.html');
  }
}
