import { ProductsPage } from "../pages/product.page";
import { LoginPage } from "./../pages/login.page";
import { expect, test } from "@playwright/test";

test.describe("Login tests", () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.open();
  });

  test("TC-LOGIN-01 — Successful Login", async ({ page }) => {
    await loginPage.login("abc", "Admin1234");
    await expect(page).toHaveURL(/products/);
  });

  test("TC-LOGIN-02 — Login with less than minimum characters", async ({
    page,
  }) => {
    await loginPage.login("aa", "Admin1234");
    await expect(page).toHaveURL(loginPage.loginUrl);
    await expect(page).not.toHaveURL(/products/);
    await expect(
      loginPage.errorMessage("Login must contain at least 3 characters"),
    ).toBeVisible();
  });

  test("TC-LOGIN-03 — Login with exactly minimum characters", async ({
    page,
  }) => {
    await loginPage.login("abc", "Admin1234");
    await expect(page).toHaveURL(/products/);
  });
  test("TC-LOGIN-04 - Password with less than minimum length", async ({
    page,
  }) => {
    await loginPage.login("abc", "Less123");
    await expect(page).toHaveURL(loginPage.loginUrl);
    await expect(
      loginPage.errorMessage("Password must contain at least 8 characters"),
    ).toBeVisible();
  });

  test("TC-LOGIN-05 - Password without uppercase letter", async ({ page }) => {
    await loginPage.login("abc", "password123");
    await expect(page).toHaveURL(loginPage.loginUrl);
    await expect(
      loginPage.errorMessage(
        "Password must contain at least one uppercase letter",
      ),
    ).toBeVisible();
  });

  test("TC-LOGIN-06 - Password without digit", async ({ page }) => {
    await loginPage.login("abc", "Password");
    await expect(page).toHaveURL(loginPage.loginUrl);

    await expect(
      loginPage.errorMessage("Password must contain at least one digit"),
    ).toBeVisible();
  });

  test("TC-LOGIN-07 - Invalid password meeting password requirements", async ({
    page,
  }) => {
    await loginPage.login("abc", "Passwor1");
    await expect(page).toHaveURL(loginPage.loginUrl);

    await expect(loginPage.errorMessage("Invalid credentials")).toBeVisible();
  });

  test("TC-LOGIN-08 — Empty Login field", async ({ page }) => {
    await loginPage.login("", "Admin1234");
    await expect(page).toHaveURL(loginPage.loginUrl);

    await expect(loginPage.errorMessage("Login is required")).toBeVisible();
  });

  test("TC-LOGIN-09 — Empty Password field", async ({ page }) => {
    await loginPage.login("abc", "");
    await expect(page).toHaveURL(loginPage.loginUrl);

    await expect(loginPage.errorMessage("Password is required")).toBeVisible();
  });

  test("TC-LOGIN-10 — Both Login and Password fields are empty", async ({
    page,
  }) => {
    await loginPage.login("", "");
    await expect(page).toHaveURL(loginPage.loginUrl);
    await expect(loginPage.errorMessage("Login is required")).toBeVisible();
    await expect(loginPage.errorMessage("Password is required")).toBeVisible();
  });

  test("TC-LOGIN-11 — Login with three whitespace characters", async ({
    page,
  }) => {
    test.fail(true, "BUG-001 — Login with three whitespace characters");
    await loginPage.login("   ", "Admin1234");
    await expect(page).toHaveURL(loginPage.loginUrl);
    await expect(
      loginPage.errorMessage("Login cannot contain only whitespace characters"),
    ).toBeVisible();
  });
  test("TC-LOGIN-12 — Access protected page without authentication", async ({
    page,
  }) => {
    const protectedUrl = new URL("/products", page.url()).href;

    await page.goto(protectedUrl);
    await expect(page).toHaveURL(loginPage.loginUrl);
  });
  test("TC-LOGIN-13	Successful logout", async ({ page }) => {
    const productPage = new ProductsPage(page);
    await loginPage.login("abc", "Admin1234");
    await expect(page).toHaveURL(/products/);
    await productPage.logout();
    await expect(page).toHaveURL(loginPage.loginUrl);
  });
  test(" TC-LOGIN-14 Access protected page after logout", async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await loginPage.login("abc", "Admin1234");
    await expect(page).toHaveURL(/products/);
    const protectedUrl = page.url();
    await productsPage.logout();
    await expect(page).toHaveURL(loginPage.loginUrl);

    await page.goto(protectedUrl);
    await expect(page).toHaveURL(loginPage.loginUrl);
  });
});
