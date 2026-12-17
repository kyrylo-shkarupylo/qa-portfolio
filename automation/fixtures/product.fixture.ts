import { test as base } from "./auth.fixture";
import { ProductsPage } from "../pages/product.page";

type ProductFixtures = {
  productsPage: ProductsPage;
};

export const test = base.extend<ProductFixtures>({
  productsPage: async ({ authedPage }, use) => {
    const productsPage = new ProductsPage(authedPage);

    await use(productsPage);
  },
});

export { expect } from "@playwright/test";
