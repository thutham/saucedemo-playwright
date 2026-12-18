import { test, expect } from "../fixtures/pages";
import { USERS } from "../test-data/users";
import { PRODUCTS } from "../test-data/products";
import { CUSTOMERS } from "../test-data/customers";

test.describe("Checkout", () => {
  // Runs before EACH test in this group: log in first.
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.loginAs(USERS.standard);
  });
  test("should complete an order with two products", async ({
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await inventoryPage.addToCart(PRODUCTS.backpack);
    await inventoryPage.addToCart(PRODUCTS.bikeLight);
    await inventoryPage.goToCart();

    const prices = await cartPage.getAllPrices();
    const expectedTotal = prices.reduce((sum, p) => sum + p, 0);
    await cartPage.checkout();

    await checkoutPage.fillInfo(
      CUSTOMERS.firstName,
      CUSTOMERS.lastName,
      CUSTOMERS.postalCode,
    );
    await checkoutPage.continue();

    await expect(checkoutPage.itemNames).toHaveText([
      PRODUCTS.backpack,
      PRODUCTS.bikeLight,
    ]);
    expect(await checkoutPage.getSubtotal()).toBeCloseTo(expectedTotal, 2);

    await checkoutPage.finish();

    await expect(checkoutPage.completeHeader).toHaveText(
      "Thank you for your order!",
    );
    await expect(checkoutPage.cartBadge).toBeHidden();
  });
});
