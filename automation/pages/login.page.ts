import { Locator, Page } from "@playwright/test";

export class LoginPage {
  readonly page: Page;
  readonly loginInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly loginUrl: string;

  constructor(page: Page) {
    this.page = page;
    this.loginUrl = "/";
    this.loginInput = page.locator('input[name="login"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.getByRole("button", { name: "Login" });
  }

  errorMessage(message: string): Locator {
    return this.page.getByText(message);
  }

  async open(): Promise<void> {
    await this.page.goto(this.loginUrl);
  }

  async login(name: string, password: string): Promise<void> {
    await this.loginInput.fill(name);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
