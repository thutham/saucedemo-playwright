import { test, expect } from "../fixtures/pages";
import { PASSWORD, USERS } from "../test-data/users";

test.describe("Đăng nhập", () => {
  test("đăng nhập thành công với standard_user", async ({ loginPage, inventoryPage, page }) => {
    await loginPage.open();
    await loginPage.login(USERS.standard, PASSWORD);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText("Products");
  });

  test("user bị khóa không đăng nhập được", async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(USERS.lockedOut, PASSWORD);

    await expect(loginPage.errorMessage).toHaveText(
      "Epic sadface: Sorry, this user has been locked out.",
    );
  });
});
