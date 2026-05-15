import { type Locator, type Page, expect } from '@playwright/test';

export class LoginPage {
  // 1. Define the properties (the elements on the page)
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly flashMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    // 2. Initialize the locators in the constructor
    this.usernameInput = page.getByRole('textbox',{ name: 'Username'});
    this.passwordInput = page.getByRole('textbox',{ name: 'Password'});
    this.loginButton = page.getByText('Login', {exact: true});
    this.flashMessage = page.locator('#flash');
  }

  // 3. Define actions (methods) the user can take
  async goto() {
    await this.page.goto('https://the-internet.herokuapp.com/login');
  }

  async login(user: string, pass: string) {
    await this.usernameInput.fill(user);
    await this.passwordInput.fill(pass);
    await this.loginButton.click();
  }
}