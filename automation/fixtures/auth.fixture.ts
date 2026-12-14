import { LoginPage } from "./../pages/login.page";
import { test as base, Page } from "@playwright/test";
type MyFixtures = {
  authedPage: Page;
};
export const test = base.extend<MyFixtures>({
  authedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login("abc", "Admin1234");
    await page.waitForURL(/product/);
    await use(page);
  },
});
export { expect } from "@playwright/test";
