import { validProduct } from "../../test-data/product.data";
import { expect, test } from "../../fixtures/product.fixture";

import { PreviewPage } from "../../pages/preview.page";

let productName: string | undefined;

test.describe("Preview Product", () => {
  test.beforeEach(() => {
    productName = undefined;
  });

  test.afterEach(async ({ productsPage }) => {
    if (productsPage.page.url().endsWith("/preview")) {
      await productsPage.page.goBack();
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

  test("TC-PRODUCT-21 — Open product catalog", async ({
    page,
    productsPage,
  }) => {
    const previewPage = new PreviewPage(page);
    const product = {
      ...validProduct,
      name: `Shorts ${Date.now()}`,
    };

    productName = product.name;
    await productsPage.addProduct(product);
    await expect(productsPage.productRow(productName)).toBeVisible();
    await productsPage.openPreview();
    await expect(page).toHaveURL(previewPage.previewURL);

    await expect(previewPage.productName(productName)).toBeVisible();
  });
  test("TC-PRODUCT-22 — Product card displays product information", async ({
    page,
    productsPage,
  }) => {
    const previewPage = new PreviewPage(page);

    const product = {
      ...validProduct,
      name: `Shorts ${Date.now()}`,
      photoURL: "https://picsum.photos/id/237/400/300",
      description: "Comfortable summer shorts",
    };

    productName = product.name;

    await productsPage.addProduct(product);
    await expect(productsPage.productRow(productName)).toBeVisible();

    await productsPage.openPreview();
    await expect(page).toHaveURL(previewPage.previewURL);

    const card = previewPage.productCard(productName);

    await expect(card).toBeVisible();
    await expect(
      card.getByRole("heading", { name: productName, exact: true }),
    ).toBeVisible();
    await expect(
      card.getByText(`${product.price}₴`, { exact: true }),
    ).toBeVisible();
    await expect(
      card.getByText(`Кількість: ${product.quantity}`, { exact: true }),
    ).toBeVisible();
    await expect(
      card.getByText(product.description, { exact: true }),
    ).toBeVisible();
    await expect(card.getByRole("img")).toBeVisible();

    await expect(card.getByRole("img")).toHaveCSS(
      "background-image",
      `url("${product.photoURL}")`,
    );
  });
  test("TC-PRODUCT-23 — Product card without Photo URL", async ({
    page,
    productsPage,
  }) => {
    const previewPage = new PreviewPage(page);

    const product = {
      ...validProduct,
      name: `Shorts ${Date.now()}`,
      photoURL: "",
      description: "Comfortable summer shorts",
    };

    productName = product.name;

    await productsPage.addProduct(product);
    await expect(productsPage.productRow(productName)).toBeVisible();

    await productsPage.openPreview();
    await expect(page).toHaveURL(previewPage.previewURL);

    const card = previewPage.productCard(productName);

    await expect(card).toBeVisible();

    await expect(
      card.getByRole("heading", { name: productName, exact: true }),
    ).toBeVisible();

    await expect(
      card.getByText(product.description, { exact: true }),
    ).toBeVisible();

    await expect(
      card.getByText(`${product.price}₴`, { exact: true }),
    ).toBeVisible();

    await expect(
      card.getByText(`Кількість: ${product.quantity}`, { exact: true }),
    ).toBeVisible();

    await expect(card.getByRole("img")).toHaveCSS(
      "background-image",
      'url("https://placeholdpicsum.dev/photo/400/300")',
    );
  });
  test("TC-PRODUCT-24 — Product card with Quantity = 0", async ({
    page,
    productsPage,
  }) => {
    const previewPage = new PreviewPage(page);
    const product = {
      ...validProduct,
      name: `Shorts ${Date.now()}`,
      quantity: 0,
    };
    productName = product.name;
    await productsPage.addProduct(product);
    await expect(productsPage.productRow(productName)).toBeVisible();
    await productsPage.openPreview();
    await expect(page).toHaveURL(previewPage.previewURL);

    const card = previewPage.productCard(productName);
    await expect(card).toBeVisible();
    await expect(
      card.getByText(`Кількість: ${product.quantity}`, { exact: true }),
    ).toBeVisible();
  });
});
