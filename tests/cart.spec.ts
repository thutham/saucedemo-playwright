import { test, expect } from "../fixtures/pages";
import { PRODUCTS } from "../test-data/products";

test.describe("Cart", { tag: ["@smoke", "@cart"] }, () => {
  // Already logged in via storageState (see auth.setup.ts): just open the page.
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.open();
  });

  test("should show the added products in the cart", async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.addToCart(PRODUCTS.backpack);
    await inventoryPage.addToCart(PRODUCTS.bikeLight);
    await expect(inventoryPage.cartBadge).toHaveText("2");
    await inventoryPage.goToCart();
    const productNames = await cartPage.getAllNames();
    expect(productNames).toEqual([PRODUCTS.backpack, PRODUCTS.bikeLight]);
  });
  test("should remove a product from the cart", async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.addToCart(PRODUCTS.backpack);
    await inventoryPage.addToCart(PRODUCTS.bikeLight);
    await expect(inventoryPage.cartBadge).toHaveText("2");
    await inventoryPage.goToCart();
    await cartPage.removeFromCart(PRODUCTS.backpack);
    const productNames = await cartPage.getAllNames();
    await expect(inventoryPage.cartBadge).toHaveText("1");
    expect(productNames).toEqual([PRODUCTS.bikeLight]);
  });
  test("should go back to products when clicking Continue Shopping", async ({
    inventoryPage,
    cartPage,
    page,
  }) => {
    await inventoryPage.goToCart();
    await cartPage.continueShopping();
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText("Products");
  });
});
