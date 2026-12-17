import { validProduct } from "../../test-data/product.data";
import { expect, test } from "../../fixtures/product.fixture";

let productName: string | undefined;

test.describe("Delete Product", () => {
  test.beforeEach(() => {
    productName = undefined;
  });

  test.afterEach(async ({ productsPage }) => {
    if (productName !== undefined) {
      const row = productsPage.productRow(productName);

      const exists = await row
        .waitFor({ state: "visible", timeout: 3000 })
        .then(
          () => true,
          () => false,
        );

      if (exists) {
        await productsPage.deleteProduct(productName);
      }
    }

    productName = undefined;
  });

  test("TC-PRODUCT-20 — Delete existing product", async ({ productsPage }) => {
    const product = {
      ...validProduct,
      name: `Shorts ${Date.now()}`,
    };

    productName = product.name;
    await productsPage.addProduct(product);
    await expect(productsPage.productRow(productName)).toBeVisible();
    await productsPage.deleteProduct(productName);
    await expect(productsPage.productRow(productName)).toHaveCount(0);
  });
});
