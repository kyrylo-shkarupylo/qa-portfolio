import { LoginPage } from "./../pages/login.page";
import { expect, test } from "@playwright/test";

test.describe("Login tests", () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.open();
  });

  test("Successful Login", async ({ page }) => {
    await loginPage.login("abc", "Admin1234");
    await expect(page).toHaveURL(/products/);
  });

  test("Login with less than minimum characters", async ({ page }) => {
    await loginPage.login("aa", "Admin1234");
    await expect(page).toHaveURL(loginPage.loginUrl);
    await expect(page).not.toHaveURL(/products/);
    await expect(
      loginPage.errorMessage("Login must contain at least 3 characters"),
    ).toBeVisible();
  });

  test("Login with exactly minimum characters", async ({ page }) => {
    await loginPage.login("abc", "Admin1234");
    await expect(page).toHaveURL(/products/);
  });
  test("Password with less than minimum length", async ({ page }) => {
    await loginPage.login("abc", "Less123");
    await expect(page).toHaveURL(loginPage.loginUrl);
    await expect(page).not.toHaveURL(/products/);
    await expect(
      loginPage.errorMessage("Password must contain at least 8 characters"),
    ).toBeVisible();
  });
  test("Password without uppercase letter", async ({ page }) => {
    await loginPage.login("abc", "password123");
    await expect(page).toHaveURL(loginPage.loginUrl);
    await expect(page).not.toHaveURL(/products/);
    await expect(
      loginPage.errorMessage(
        "Password must contain at least one uppercase letter",
      ),
    ).toBeVisible();
  });
  test("Password without digit", async ({ page }) => {
    await loginPage.login("abc", "Password");
    await expect(page).toHaveURL(loginPage.loginUrl);
    await expect(page).not.toHaveURL(/products/);
    await expect(
      loginPage.errorMessage("Password must contain at least one digit"),
    ).toBeVisible();
  });
  test("Invalid password meeting password requirements", async ({ page }) => {
    await loginPage.login("abc", "Passwor1");
    await expect(page).toHaveURL(loginPage.loginUrl);
    await expect(page).not.toHaveURL(/products/);
    await expect(loginPage.errorMessage("Invalid credentials")).toBeVisible();
  });
  test("Empty Login field", async ({ page }) => {
    await loginPage.login("", "Admin1234");
    await expect(page).toHaveURL(loginPage.loginUrl);
    await expect(page).not.toHaveURL(/products/);
    await expect(loginPage.errorMessage("Login is required")).toBeVisible();
  });

  test("Empty Password field", async ({ page }) => {
    await loginPage.login("abc", "");
    await expect(page).toHaveURL(loginPage.loginUrl);
    await expect(page).not.toHaveURL(/products/);
    await expect(loginPage.errorMessage("Password is required")).toBeVisible();
  });

  test("Both Login and Password fields are empty", async ({ page }) => {
    await loginPage.login("", "");
    await expect(page).toHaveURL(loginPage.loginUrl);
    await expect(page).not.toHaveURL(/products/);
    await expect(loginPage.errorMessage("Login is required")).toBeVisible();
    await expect(loginPage.errorMessage("Password is required")).toBeVisible();
  });

  test("Login with three whitespace characters", async ({ page }) => {
    test.fail(true, "BUG-001 — Login with three whitespace characters");
    await loginPage.login("   ", "Admin1234");
    await expect(page).toHaveURL(loginPage.loginUrl);
    await expect(
      loginPage.errorMessage("Login cannot contain only whitespace characters"),
    ).toBeVisible();
  });
});
