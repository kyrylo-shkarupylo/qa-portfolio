import { Locator, Page, expect } from "@playwright/test";

export type ProductData = {
  category: string;
  name: string;
  quantity: string | number;
  price: string | number;
  photoURL?: string;
  description?: string;
};

export class ProductsPage {
  readonly page: Page;
  readonly productURL: string;
  readonly addProductBtn: Locator;
  readonly inputCategory: Locator;
  readonly inputName: Locator;
  readonly inputQuantity: Locator;
  readonly inputPrice: Locator;
  readonly inputPhotoUrl: Locator;
  readonly inputDescription: Locator;
  readonly submitProductBtn: Locator;
  readonly productModal: Locator;
  readonly previewBtn: Locator;
  readonly logoutBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productURL = "/products";
    this.addProductBtn = page.getByRole("button", { name: "Add Product" });
    this.inputCategory = page.getByRole("textbox", { name: "category" });
    this.inputName = page.getByRole("textbox", { name: "name" });
    this.inputQuantity = page.getByRole("spinbutton", { name: "quantity" });
    this.inputPrice = page.getByRole("spinbutton", { name: "price" });
    this.inputPhotoUrl = page.getByRole("textbox", { name: "photo" });
    this.inputDescription = page.getByRole("textbox", { name: "description" });
    this.submitProductBtn = page.getByRole("button", { name: "submit" });
    this.productModal = page.getByRole("dialog");
    this.previewBtn = page.getByRole("button", { name: "Preview" });
    this.logoutBtn = page.getByRole("button", { name: "LOGOUT" });
  }

  private async fillProductForm(data: ProductData): Promise<void> {
    await this.inputCategory.fill(data.category);
    await this.inputName.fill(data.name);
    await this.inputQuantity.fill(String(data.quantity));
    await this.inputPrice.fill(String(data.price));

    if (data.photoURL !== undefined) {
      await this.inputPhotoUrl.fill(data.photoURL);
    }

    if (data.description !== undefined) {
      await this.inputDescription.fill(data.description);
    }
  }

  async addProduct(data: ProductData): Promise<void> {
    await this.addProductBtn.click();
    await this.fillProductForm(data);
    await this.submitProductBtn.click();
  }
  async deleteProduct(name: string): Promise<void> {
    const row = this.productRow(name);
    const deleted = this.page.waitForResponse(
      (r) => r.request().method() === "DELETE",
    );
    await row.locator("button.MuiIconButton-colorError").click();
    await deleted;
  }

  productRow(name: string): Locator {
    return this.page.getByRole("row").filter({
      has: this.page.getByRole("cell", { name, exact: true }),
    });
  }

  async editProduct(currentName: string, data: ProductData): Promise<void> {
    await this.openEditProduct(currentName);
    await this.fillProductForm(data);
    await this.submitProductBtn.click();
  }
  async isFieldMissing(field: Locator): Promise<void> {
    const isMissing = await field.evaluate(
      (element) => (element as HTMLInputElement).validity.valueMissing,
    );

    expect(isMissing).toBe(true);
  }
  async isFieldBelowMin(field: Locator): Promise<void> {
    const isBelowMin = await field.evaluate(
      (element) => (element as HTMLInputElement).validity.rangeUnderflow,
    );

    expect(isBelowMin).toBe(true);
  }
  productQuantity(name: string): Locator {
    return this.productRow(name).getByRole("cell").nth(3);
  }
  productCategory(name: string): Locator {
    return this.productRow(name).getByRole("cell").nth(1);
  }

  productPrice(name: string): Locator {
    return this.productRow(name).getByRole("cell").nth(4);
  }

  async openPreview(): Promise<void> {
    await this.previewBtn.click();
  }
  async openEditProduct(name: string): Promise<void> {
    await this.productRow(name)
      .locator("button.MuiIconButton-colorSuccess")
      .click();
  }
  async logout(): Promise<void> {
    await this.logoutBtn.click();
  }

  async expectProductData(data: ProductData): Promise<void> {
    await expect(this.productRow(data.name)).toBeVisible();
    await expect(this.productCategory(data.name)).toHaveText(data.category);
    await expect(this.productQuantity(data.name)).toHaveText(
      String(data.quantity),
    );
    await expect(this.productPrice(data.name)).toHaveText(`$${data.price}`);
  }
  async closeProductModal(): Promise<void> {
    await this.page.keyboard.press("Escape");
    await expect(this.productModal).toBeHidden();
  }
}
