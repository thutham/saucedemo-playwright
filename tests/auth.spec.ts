import { test, expect } from "../fixtures/pages";
import { USERS } from "../test-data/users";

test.use({ storageState: { cookies: [], origins: [] } });

test.describe("Auth", () => {
  test("should log out and return to the login page", { tag: "@smoke" }, async ({
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.loginAs(USERS.standard);

    await inventoryPage.logout();

    await expect(loginPage.loginButton).toBeVisible();
  });
  const protectedPaths = [
    "/inventory.html",
    "/cart.html",
    "/checkout-step-one.html",
  ];
  const blockedError = (path: string) =>
    `Epic sadface: You can only access '${path}' when you are logged in.`;

  for (const path of protectedPaths) {
    test(`should block ${path} when not logged in`, async ({
      loginPage,
      page,
    }) => {
      await page.goto(path);

      await expect(loginPage.errorMessage).toHaveText(blockedError(path));
    });
  }
  test("should not access products after logging out", async ({
    loginPage,
    inventoryPage,
    page,
  }) => {
    await loginPage.loginAs(USERS.standard);

    await inventoryPage.logout();

    await expect(loginPage.loginButton).toBeVisible();

    await page.goto("/inventory.html");
    await expect(loginPage.errorMessage).toHaveText(
      blockedError("/inventory.html"),
    );
  });
});
