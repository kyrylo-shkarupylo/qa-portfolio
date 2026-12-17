import { validProduct } from "../../test-data/product.data";
import { expect, test } from "../../fixtures/product.fixture";

let productName: string | undefined;

test.describe("Add Product", () => {
  test.beforeEach(() => {
    productName = undefined;
  });

  test.afterEach(async ({ productsPage }) => {
    if (await productsPage.productModal.isVisible()) {
      await productsPage.closeProductModal();
    }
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

  test("TC-PRODUCT-01 — Add product with all required fields", async ({
    productsPage,
  }) => {
    const product = { ...validProduct, name: `Keyboard ${Date.now()}` };
    productName = product.name;
    await productsPage.addProduct(product);
    await productsPage.expectProductData(product);
  });

  test("TC-PRODUCT-02 — Add product without Category", async ({
    productsPage,
  }) => {
    const product = {
      ...validProduct,
      category: "",
      name: `Keyboard ${Date.now()}`,
    };

    productName = product.name;

    await productsPage.addProduct(product);

    await expect(productsPage.productModal).toBeVisible();
    await productsPage.isFieldMissing(productsPage.inputCategory);

    await productsPage.closeProductModal();

    await expect(productsPage.productRow(product.name)).toHaveCount(0);
  });

  test("TC-PRODUCT-03 — Add product without Name", async ({ productsPage }) => {
    const product = {
      ...validProduct,
      name: "",
      category: `Electronics ${Date.now()}`,
    };

    productName = product.category;

    await productsPage.addProduct(product);

    await expect(productsPage.productModal).toBeVisible();
    await productsPage.isFieldMissing(productsPage.inputName);

    await productsPage.closeProductModal();

    await expect(productsPage.productRow(product.category)).toHaveCount(0);
  });

  test("TC-PRODUCT-04 — Add product without Quantity", async ({
    productsPage,
  }) => {
    const product = {
      ...validProduct,
      quantity: "",
      name: `Keyboard ${Date.now()}`,
    };

    productName = product.name;

    await productsPage.addProduct(product);

    await expect(productsPage.productModal).toBeVisible();
    await productsPage.isFieldMissing(productsPage.inputQuantity);

    await productsPage.closeProductModal();

    await expect(productsPage.productRow(product.name)).toHaveCount(0);
  });

  test("TC-PRODUCT-05 — Add product without Price", async ({
    productsPage,
  }) => {
    const product = {
      ...validProduct,
      price: "",
      name: `Keyboard ${Date.now()}`,
    };

    productName = product.name;

    await productsPage.addProduct(product);

    await expect(productsPage.productModal).toBeVisible();
    await productsPage.isFieldMissing(productsPage.inputPrice);

    await productsPage.closeProductModal();

    await expect(productsPage.productRow(product.name)).toHaveCount(0);
  });

  test("TC-PRODUCT-06 — Add product with negative Quantity", async ({
    productsPage,
  }) => {
    test.fail(true, "BUG-002 — Add product with negative Quantity");

    const product = {
      ...validProduct,
      quantity: -1,
      name: `Keyboard ${Date.now()}`,
    };

    productName = product.name;

    await productsPage.addProduct(product);

    await productsPage.page.waitForTimeout(2000);

    await expect(productsPage.productRow(product.name)).toHaveCount(0);
  });

  test("TC-PRODUCT-07 — Add product with negative Price", async ({
    productsPage,
  }) => {
    test.fail(true, "BUG-003 — Add product with negative Price");

    const product = {
      ...validProduct,
      price: -1,
      name: `Keyboard ${Date.now()}`,
    };

    productName = product.name;

    await productsPage.addProduct(product);

    await productsPage.page.waitForTimeout(2000);

    await expect(productsPage.productRow(product.name)).toHaveCount(0);
  });

  test("TC-PRODUCT-08 — Add product with Quantity = 0", async ({
    productsPage,
  }) => {
    const product = {
      ...validProduct,
      quantity: 0,
      name: `Keyboard ${Date.now()}`,
    };
    productName = product.name;
    await productsPage.addProduct(product);
    await productsPage.expectProductData(product);
  });

  test("TC-PRODUCT-09 — Add product with Price = 0", async ({
    productsPage,
  }) => {
    const product = {
      ...validProduct,
      price: 0,
      name: `Keyboard ${Date.now()}`,
    };
    productName = product.name;
    await productsPage.addProduct(product);
    await productsPage.expectProductData(product);
  });

  test("TC-PRODUCT-10 — Add product with decimal Quantity", async ({
    productsPage,
  }) => {
    test.fail(true, "BUG-004 — Add product with decimal Quantity");

    const product = {
      ...validProduct,
      quantity: 1.5,
      name: `Keyboard ${Date.now()}`,
    };

    productName = product.name;

    await productsPage.addProduct(product);

    await productsPage.page.waitForTimeout(2000);

    await expect(productsPage.productRow(product.name)).toHaveCount(0);
  });
});
