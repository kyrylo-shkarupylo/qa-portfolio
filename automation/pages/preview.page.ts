import { Page, Locator } from "@playwright/test";

export class PreviewPage {
  readonly page: Page;
  readonly previewURL: RegExp;

  constructor(page: Page) {
    this.page = page;
    this.previewURL = /\/preview$/;
  }
  productName(name: string): Locator {
    return this.page.getByText(name, { exact: true });
  }
  productCard(name: string): Locator {
    return this.page.locator(".MuiCard-root").filter({
      has: this.page.getByRole("heading", { name, exact: true }),
    });
  }
}
