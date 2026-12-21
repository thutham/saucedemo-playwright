import { test, expect } from "../fixtures/pages";
import { PASSWORD, USERS } from "../test-data/users";

test.use({ storageState: { cookies: [], origins: [] } });

test.describe("Login", () => {
  test(
    "should log in successfully with standard_user",
    { tag: "@smoke" },
    async ({ loginPage, inventoryPage, page }) => {
      await loginPage.open();
      await loginPage.login(USERS.standard, PASSWORD);

      await expect(page).toHaveURL(/inventory\.html/);
      await expect(inventoryPage.title).toHaveText("Products");
    },
  );

  test("should show an error for a locked-out user", async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(USERS.lockedOut, PASSWORD);

    await expect(loginPage.errorMessage).toHaveText(
      "Epic sadface: Sorry, this user has been locked out.",
    );
  });
  const invalidLogins = [
    {
      name: "empty username",
      username: "",
      password: PASSWORD,
      error: "Epic sadface: Username is required",
    },
    {
      name: "empty password",
      username: USERS.standard,
      password: "",
      error: "Epic sadface: Password is required",
    },
    {
      name: "invalid password",
      username: USERS.standard,
      password: "abc",
      error:
        "Epic sadface: Username and password do not match any user in this service",
    },
  ];

  for (const c of invalidLogins) {
    test(`should show an error for ${c.name}`, async ({ loginPage, page }) => {
      await loginPage.open();
      await loginPage.login(c.username, c.password);
      await expect(loginPage.errorMessage).toHaveText(c.error);
      await expect(page).not.toHaveURL(/inventory\.html/);
    });
  }
});
