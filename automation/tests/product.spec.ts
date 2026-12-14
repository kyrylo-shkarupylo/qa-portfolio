import { validProduct, editValidProduct } from "./../test-data/product.data";
import { expect, test } from "../fixtures/auth.fixture";
import { ProductsPage } from "../pages/product.page";

let productsPage: ProductsPage;
let productName: string | undefined;
let editedProductName: string | undefined;

test.describe("Product Test", () => {
  test.beforeEach(async ({ authedPage }) => {
    productsPage = new ProductsPage(authedPage);
    productName = undefined;
  });
  test.afterEach(async () => {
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

  test.describe("Add Product", () => {
    test("TC-PRODUCT-01 — Add product with all required fields", async () => {
      const product = { ...validProduct, name: `Keyboard ${Date.now()}` };
      productName = product.name;
      await productsPage.addProduct(product);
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

    test("TC-PRODUCT-02 — Add product without Category", async () => {
      const product = {
        ...validProduct,
        category: "",
        name: `Keyboard ${Date.now()}`,
      };

      productName = product.name;

      await productsPage.addProduct(product);

      await expect(productsPage.productModal).toBeVisible();
      await productsPage.isFieldMissing(productsPage.inputCategory);

      await productsPage.page.keyboard.press("Escape");
      await expect(productsPage.productModal).toBeHidden();

      await expect(productsPage.productRow(product.name)).toHaveCount(0);
    });

    test("TC-PRODUCT-03 — Add product without Name", async () => {
      const product = {
        ...validProduct,
        name: "",
        category: `Electronics ${Date.now()}`,
      };

      productName = product.category;

      await productsPage.addProduct(product);

      await expect(productsPage.productModal).toBeVisible();
      await productsPage.isFieldMissing(productsPage.inputName);

      await productsPage.page.keyboard.press("Escape");
      await expect(productsPage.productModal).toBeHidden();

      await expect(productsPage.productRow(product.category)).toHaveCount(0);
    });

    test("TC-PRODUCT-04 — Add product without Quantity", async () => {
      const product = {
        ...validProduct,
        quantity: "",
        name: `Keyboard ${Date.now()}`,
      };

      productName = product.name;

      await productsPage.addProduct(product);

      await expect(productsPage.productModal).toBeVisible();
      await productsPage.isFieldMissing(productsPage.inputQuantity);

      await productsPage.page.keyboard.press("Escape");
      await expect(productsPage.productModal).toBeHidden();

      await expect(productsPage.productRow(product.name)).toHaveCount(0);
    });

    test("TC-PRODUCT-05 — Add product without Price", async () => {
      const product = {
        ...validProduct,
        price: "",
        name: `Keyboard ${Date.now()}`,
      };

      productName = product.name;

      await productsPage.addProduct(product);

      await expect(productsPage.productModal).toBeVisible();
      await productsPage.isFieldMissing(productsPage.inputPrice);

      await productsPage.page.keyboard.press("Escape");
      await expect(productsPage.productModal).toBeHidden();

      await expect(productsPage.productRow(product.name)).toHaveCount(0);
    });

    test("TC-PRODUCT-06 — Add product with negative Quantity", async () => {
      test.fail(true, "BUG-002 - Add product with negative Quantity");
      const product = {
        ...validProduct,
        quantity: -1,
        name: `Keyboard ${Date.now()}`,
      };
      productName = product.name;

      await productsPage.addProduct(product);

      await expect(productsPage.page.getByRole("dialog")).toBeVisible();

      await productsPage.page.keyboard.press("Escape");

      await expect(productsPage.productModal).toBeHidden();

      await expect(productsPage.productRow(product.name)).toHaveCount(0);
    });

    test("TC-PRODUCT-07 — Add product with negative Price", async () => {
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

    test("TC-PRODUCT-08 — Add product with Quantity = 0", async () => {
      const product = {
        ...validProduct,
        quantity: 0,
        name: `Keyboard ${Date.now()}`,
      };
      productName = product.name;
      await productsPage.addProduct(product);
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

    test("TC-PRODUCT-09 — Add product with Price = 0", async () => {
      const product = {
        ...validProduct,
        price: 0,
        name: `Keyboard ${Date.now()}`,
      };
      productName = product.name;
      await productsPage.addProduct(product);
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

    test("TC-PRODUCT-10 — Add product with decimal Quantity", async () => {
      test.fail(true, "BUG-004 Add product with decimal Quantity.");
      const product = {
        ...validProduct,
        quantity: 1.5,
        name: `Keyboard ${Date.now()}`,
      };

      productName = product.name;

      await productsPage.addProduct(product);

      await expect(productsPage.productModal).toBeVisible();

      await productsPage.page.keyboard.press("Escape");

      await expect(productsPage.productModal).toBeHidden();

      await expect(productsPage.productRow(product.name)).toHaveCount(0);
    });
  });
  test.describe("Edit Product", () => {
    test("TC-PRODUCT-11 — Edit all product fields", async () => {
      const product = {
        ...validProduct,
        name: `Keyboard ${Date.now()}`,
      };

      productName = product.name;

      await productsPage.addProduct(product);
      await expect(productsPage.productRow(product.name)).toBeVisible();

      const edited = {
        ...editValidProduct,
        name: `Shorts ${Date.now()}`,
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

    test("TC-PRODUCT-12 — Edit without Category", async () => {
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

    test("TC-PRODUCT-13 — Edit without Name", async () => {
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
    test("TC-PRODUCT-14 — Edit without Quantity", async () => {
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
    test("TC-PRODUCT-15 — Edit without Price", async () => {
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
    test("TC-PRODUCT-16 — Edit with negative Quantity", async () => {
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
    test("TC-PRODUCT-17 — Edit with negative Price", async () => {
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
    test("TC-PRODUCT-18 — Edit with Quantity=0", async () => {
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

    test("TC-PRODUCT-19 — Edit with decimal Quantity", async () => {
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
});
