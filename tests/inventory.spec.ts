import { test, expect } from "../fixtures/pages";
import { USERS } from "../test-data/users";
import { PRODUCTS } from "../test-data/products";

test.describe("Products", () => {
  // Runs before EACH test in this group: log in first.
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.loginAs(USERS.standard);
  });

  test("should show cart badge 1 after adding one product", async ({
    inventoryPage,
  }) => {
    await inventoryPage.addToCart(PRODUCTS.backpack);

    await expect(inventoryPage.cartBadge).toHaveText("1");
  });

  test("should show cart badge 2 after adding two products", async ({
    inventoryPage,
  }) => {
    await inventoryPage.addToCart(PRODUCTS.backpack);
    await inventoryPage.addToCart(PRODUCTS.bikeLight);

    await expect(inventoryPage.cartBadge).toHaveText("2");
  });

  test("should show cart badge 1 after removing one product", async ({
    inventoryPage,
  }) => {
    await inventoryPage.addToCart(PRODUCTS.backpack);
    await inventoryPage.addToCart(PRODUCTS.bikeLight);
    await expect(inventoryPage.cartBadge).toHaveText("2");

    await inventoryPage.removeFromCart(PRODUCTS.backpack);

    await expect(inventoryPage.cartBadge).toHaveText("1");
    await expect(inventoryPage.addToCartButton(PRODUCTS.backpack)).toBeVisible();
  });

  test("should hide cart badge after removing all products", async ({
    inventoryPage,
  }) => {
    await inventoryPage.addToCart(PRODUCTS.backpack);
    await expect(inventoryPage.cartBadge).toHaveText("1");

    await inventoryPage.removeFromCart(PRODUCTS.backpack);

    await expect(inventoryPage.cartBadge).toBeHidden();
    await expect(inventoryPage.addToCartButton(PRODUCTS.backpack)).toBeVisible();
  });
});