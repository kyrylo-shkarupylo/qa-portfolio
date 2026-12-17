import { Page, Locator, expect } from "@playwright/test";
import { ProductData } from "./product.page";

export class PreviewPage {
  readonly page: Page;
  readonly previewURL: string;

  constructor(page: Page) {
    this.page = page;
    this.previewURL = "/preview";
  }
  productName(name: string): Locator {
    return this.page.getByText(name, { exact: true });
  }
  productCard(name: string): Locator {
    return this.page.locator(".MuiCard-root").filter({
      has: this.page.getByRole("heading", { name, exact: true }),
    });
  }
  async expectProductCard(data: ProductData): Promise<void> {
    const card = this.productCard(data.name);

    await expect(card).toBeVisible();

    await expect(
      card.getByRole("heading", { name: data.name, exact: true }),
    ).toBeVisible();

    await expect(
      card.getByText(`${data.price}₴`, { exact: true }),
    ).toBeVisible();

    await expect(
      card.getByText(`Кількість: ${data.quantity}`, { exact: true }),
    ).toBeVisible();

    if (data.description) {
      await expect(
        card.getByText(data.description, { exact: true }),
      ).toBeVisible();
    }
  }
}
