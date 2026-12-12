import { Locator, Page } from "@playwright/test";

export class LoginPage {
  readonly page: Page;
  readonly loginInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly loginUrl: string;
  readonly errorMessage: (message: string) => Locator;
  constructor(page: Page) {
    this.page = page;
    this.loginUrl = "https://qa-portfolio-five-roan.vercel.app/";
    this.loginInput = page.locator('input[name="login"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.getByRole("button", { name: "Login" });
    this.errorMessage = (message) => page.getByText(message);
  }

  async open() {
    await this.page.goto(this.loginUrl);
  }

  async login(name: string, password: string) {
    await this.loginInput.fill(name);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
