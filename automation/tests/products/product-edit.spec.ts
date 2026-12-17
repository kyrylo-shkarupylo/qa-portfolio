import { validProduct, editValidProduct } from "../../test-data/product.data";
import { expect, test } from "../../fixtures/product.fixture";

let productName: string | undefined;
let editedProductName: string | undefined;

test.describe("Edit Product", () => {
  test.beforeEach(() => {
    productName = undefined;
    editedProductName = undefined;
  });

  test.afterEach(async ({ productsPage }) => {
    for (const name of [productName, editedProductName]) {
      if (name !== undefined) {
        const row = productsPage.productRow(name);
        const exists = await row
          .waitFor({ state: "visible", timeout: 3000 })
          .then(
            () => true,
            () => false,
          );

        if (exists) {
          await productsPage.deleteProduct(name);
        }
      }
    }

    productName = undefined;
    editedProductName = undefined;
  });

  test("TC-PRODUCT-11 — Edit all product fields", async ({ productsPage }) => {
    const product = {
      ...validProduct,
      name: `Keyboard ${Date.now()}`,
      photoURL: "https://images.unsplash.com/photo-1587829741301-dc798b83add3",
      description: "Mechanical keyboard with RGB backlight",
    };

    productName = product.name;

    await productsPage.addProduct(product);
    await expect(productsPage.productRow(product.name)).toBeVisible();

    const edited = {
      ...editValidProduct,
      name: `Shorts ${Date.now()}`,
      photoURL: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b",
      description: "Comfortable summer shorts",
    };

    editedProductName = edited.name;

    await productsPage.editProduct(product.name, edited);

    await expect(productsPage.productRow(edited.name)).toBeVisible();
    await expect(productsPage.productRow(product.name)).toHaveCount(0);

    await expect(productsPage.productCategory(edited.name)).toHaveText(
      edited.category,
    );

    await expect(productsPage.productQuantity(edited.name)).toHaveText(
      String(edited.quantity),
    );

    await expect(productsPage.productPrice(edited.name)).toHaveText(
      `$${edited.price}`,
    );

    await productsPage.openEditProduct(edited.name);

    await expect(productsPage.productModal).toBeVisible();

    await expect(productsPage.inputPhotoUrl).toHaveValue(edited.photoURL);

    await expect(productsPage.inputDescription).toHaveValue(edited.description);

    await productsPage.page.keyboard.press("Escape");
    await expect(productsPage.productModal).toBeHidden();
  });

  test("TC-PRODUCT-12 — Edit without Category", async ({ productsPage }) => {
    const product = {
      ...validProduct,
      name: `Keyboard ${Date.now()}`,
    };

    productName = product.name;

    await productsPage.addProduct(product);
    await expect(productsPage.productRow(product.name)).toBeVisible();

    const edited = {
      ...editValidProduct,
      category: "",
      name: `Shorts ${Date.now()}`,
    };

    await productsPage.editProduct(product.name, edited);

    await expect(productsPage.productModal).toBeVisible();
    await productsPage.isFieldMissing(productsPage.inputCategory);

    await productsPage.page.keyboard.press("Escape");
    await expect(productsPage.productModal).toBeHidden();

    await expect(productsPage.productRow(edited.name)).toHaveCount(0);
    await expect(productsPage.productRow(product.name)).toBeVisible();

    await expect(productsPage.productCategory(product.name)).toHaveText(
      product.category,
    );

    await expect(productsPage.productQuantity(product.name)).toHaveText(
      String(product.quantity),
    );

    await expect(productsPage.productPrice(product.name)).toHaveText(
      `$${product.price}`,
    );
  });

  test("TC-PRODUCT-13 — Edit without Name", async ({ productsPage }) => {
    const product = {
      ...validProduct,
      name: `Shorts ${Date.now()}`,
    };

    productName = product.name;

    await productsPage.addProduct(product);
    await expect(productsPage.productRow(product.name)).toBeVisible();

    const edited = {
      ...editValidProduct,
      name: "",
      category: `Clothes ${Date.now()}`,
    };

    await productsPage.editProduct(product.name, edited);

    await expect(productsPage.productModal).toBeVisible();
    await productsPage.isFieldMissing(productsPage.inputName);

    await productsPage.page.keyboard.press("Escape");
    await expect(productsPage.productModal).toBeHidden();

    await expect(productsPage.productRow(product.name)).toBeVisible();

    await expect(productsPage.productCategory(product.name)).toHaveText(
      product.category,
    );

    await expect(productsPage.productQuantity(product.name)).toHaveText(
      String(product.quantity),
    );

    await expect(productsPage.productPrice(product.name)).toHaveText(
      `$${product.price}`,
    );
  });
  test("TC-PRODUCT-14 — Edit without Quantity", async ({ productsPage }) => {
    const product = {
      ...validProduct,
      name: `Shorts ${Date.now()}`,
    };

    productName = product.name;

    await productsPage.addProduct(product);
    await expect(productsPage.productRow(product.name)).toBeVisible();

    const edited = {
      ...editValidProduct,
      quantity: "",
      name: `Clothes ${Date.now()}`,
    };

    await productsPage.editProduct(product.name, edited);

    await expect(productsPage.productModal).toBeVisible();
    await productsPage.isFieldMissing(productsPage.inputQuantity);

    await productsPage.page.keyboard.press("Escape");
    await expect(productsPage.productModal).toBeHidden();

    await expect(productsPage.productRow(edited.name)).toHaveCount(0);
    await expect(productsPage.productRow(product.name)).toBeVisible();

    await expect(productsPage.productCategory(product.name)).toHaveText(
      product.category,
    );

    await expect(productsPage.productQuantity(product.name)).toHaveText(
      String(product.quantity),
    );

    await expect(productsPage.productPrice(product.name)).toHaveText(
      `$${product.price}`,
    );
  });
  test("TC-PRODUCT-15 — Edit without Price", async ({ productsPage }) => {
    const product = {
      ...validProduct,
      name: `Shorts ${Date.now()}`,
    };

    productName = product.name;

    await productsPage.addProduct(product);
    await expect(productsPage.productRow(product.name)).toBeVisible();

    const edited = {
      ...editValidProduct,
      price: "",
      name: `Clothes ${Date.now()}`,
    };

    await productsPage.editProduct(product.name, edited);

    await expect(productsPage.productModal).toBeVisible();
    await productsPage.isFieldMissing(productsPage.inputPrice);

    await productsPage.page.keyboard.press("Escape");
    await expect(productsPage.productModal).toBeHidden();

    await expect(productsPage.productRow(edited.name)).toHaveCount(0);
    await expect(productsPage.productRow(product.name)).toBeVisible();

    await expect(productsPage.productCategory(product.name)).toHaveText(
      product.category,
    );

    await expect(productsPage.productQuantity(product.name)).toHaveText(
      String(product.quantity),
    );

    await expect(productsPage.productPrice(product.name)).toHaveText(
      `$${product.price}`,
    );
  });
  test("TC-PRODUCT-16 — Edit with negative Quantity", async ({
    productsPage,
  }) => {
    test.fail(true, "BUG-005 — Edit product with negative Quantity");

    const product = {
      ...validProduct,
      name: `Shorts ${Date.now()}`,
    };

    productName = product.name;

    await productsPage.addProduct(product);
    await expect(productsPage.productRow(product.name)).toBeVisible();

    const edited = {
      ...editValidProduct,
      name: `Clothes ${Date.now()}`,
      quantity: -1,
    };

    editedProductName = edited.name;
    await productsPage.editProduct(product.name, edited);

    await productsPage.page.waitForTimeout(2000);

    await expect(productsPage.productRow(edited.name)).toHaveCount(0);

    await expect(productsPage.productRow(product.name)).toBeVisible();

    await expect(productsPage.productQuantity(product.name)).toHaveText(
      String(product.quantity),
    );
  });
  test("TC-PRODUCT-17 — Edit with negative Price", async ({ productsPage }) => {
    test.fail(true, "BUG-006 — Edit product with negative Price");

    const product = {
      ...validProduct,
      name: `Shorts ${Date.now()}`,
    };

    productName = product.name;

    await productsPage.addProduct(product);
    await expect(productsPage.productRow(product.name)).toBeVisible();

    const edited = {
      ...editValidProduct,
      name: `Clothes ${Date.now()}`,
      price: -1,
    };
    editedProductName = edited.name;
    await productsPage.editProduct(product.name, edited);

    await productsPage.page.waitForTimeout(2000);

    await expect(productsPage.productRow(edited.name)).toHaveCount(0);
    await expect(productsPage.productRow(product.name)).toBeVisible();

    await expect(productsPage.productPrice(product.name)).toHaveText(
      `$${product.price}`,
    );
  });
  test("TC-PRODUCT-18 — Edit with Quantity = 0", async ({ productsPage }) => {
    const product = {
      ...validProduct,
      name: `Shorts ${Date.now()}`,
    };

    productName = product.name;

    await productsPage.addProduct(product);
    await expect(productsPage.productRow(product.name)).toBeVisible();

    const edited = {
      ...editValidProduct,
      quantity: 0,
      name: `Clothes ${Date.now()}`,
    };

    await productsPage.editProduct(product.name, edited);

    await expect(productsPage.productRow(edited.name)).toBeVisible();

    productName = edited.name;

    await expect(productsPage.productRow(product.name)).toHaveCount(0);

    await expect(productsPage.productCategory(edited.name)).toHaveText(
      edited.category,
    );

    await expect(productsPage.productQuantity(edited.name)).toHaveText(
      String(edited.quantity),
    );

    await expect(productsPage.productPrice(edited.name)).toHaveText(
      `$${edited.price}`,
    );
  });

  test("TC-PRODUCT-19 — Edit with decimal Quantity", async ({
    productsPage,
  }) => {
    test.fail(true, "BUG-007 — Edit product with decimal Quantity");

    const product = {
      ...validProduct,
      name: `Shorts ${Date.now()}`,
    };

    productName = product.name;

    await productsPage.addProduct(product);
    await expect(productsPage.productRow(product.name)).toBeVisible();

    const edited = {
      ...editValidProduct,
      name: `Clothes ${Date.now()}`,
      quantity: 1.5,
    };
    editedProductName = edited.name;
    await productsPage.editProduct(product.name, edited);

    await productsPage.page.waitForTimeout(2000);

    await expect(productsPage.productRow(edited.name)).toHaveCount(0);
    await expect(productsPage.productRow(product.name)).toBeVisible();

    await expect(productsPage.productQuantity(product.name)).toHaveText(
      String(product.quantity),
    );
  });
});
