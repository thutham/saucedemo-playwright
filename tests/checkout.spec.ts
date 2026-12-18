import { test, expect } from "../fixtures/pages";
import { USERS } from "../test-data/users";
import { PRODUCTS } from "../test-data/products";
import { CUSTOMERS } from "../test-data/customers";

test.describe("Checkout form validation", () => {
  test.beforeEach(async ({ loginPage, inventoryPage, cartPage }) => {
    await loginPage.loginAs(USERS.standard);
    await inventoryPage.addToCart(PRODUCTS.backpack);
    await inventoryPage.goToCart();
    await cartPage.checkout();
  });

  const invalidCheckout = [
    {
      name: "empty first name",
      data: { ...CUSTOMERS, firstName: "" },
      error: "Error: First Name is required",
    },
    {
      name: "empty last name",
      data: { ...CUSTOMERS, lastName: "" },
      error: "Error: Last Name is required",
    },
    {
      name: "empty postal code",
      data: { ...CUSTOMERS, postalCode: "" },
      error: "Error: Postal Code is required",
    },
  ];

  for (const c of invalidCheckout) {
    test(`should show an error for ${c.name}`, async ({
      checkoutPage,
      page,
    }) => {
      await checkoutPage.fillInfo(
        c.data.firstName,
        c.data.lastName,
        c.data.postalCode,
      );
      await checkoutPage.continue();

      await expect(checkoutPage.errorMessage).toHaveText(c.error);
      await expect(page).toHaveURL(/checkout-step-one\.html/);
    });
  }

  test("should go back to the cart when clicking Cancel", async ({
    checkoutPage,
    cartPage,
    page,
  }) => {
    await checkoutPage.cancel();

    await expect(page).toHaveURL(/cart\.html/);
    await expect(cartPage.itemNames).toHaveText([PRODUCTS.backpack]);
  });
});
