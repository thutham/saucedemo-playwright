import { test, expect } from "../fixtures/pages";
import { USERS } from "../test-data/users";
import { PRODUCTS } from "../test-data/products";

test.describe("Trang sản phẩm", () => {
  // Chạy trước MỖI test trong nhóm này: đăng nhập sẵn.
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.loginAs(USERS.standard);
  });

  test("thêm 1 sản phẩm thì giỏ hàng hiện số 1", async ({ inventoryPage }) => {
    await inventoryPage.addToCart(PRODUCTS.backpack);

    await expect(inventoryPage.cartBadge).toHaveText("1");
  });

  test("thêm 2 sản phẩm thì giỏ hàng hiện số 2", async ({ inventoryPage }) => {
    await inventoryPage.addToCart(PRODUCTS.backpack);
    await inventoryPage.addToCart(PRODUCTS.bikeLight);

    await expect(inventoryPage.cartBadge).toHaveText("2");
  });
});
