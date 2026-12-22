import { test, expect } from "../fixtures/pages";
import { PRODUCTS, PRODUCT_IDS } from "../test-data/products";
import { CUSTOMERS } from "../test-data/customers";

test.describe("Checkout", () => {
  test(
    "should place an order successfully",
    { tag: "@smoke" },
    async ({ cartPage, checkoutPage }) => {
      // Step 1 returns the expected total, because step 3 needs it
      const expectedTotal =
        await test.step("Seed cart and open it", async () => {
          await cartPage.seedCart([
            PRODUCT_IDS.backpack,
            PRODUCT_IDS.bikeLight,
          ]);
          await cartPage.open();
          // Expected subtotal = sum of the prices shown in the cart (no hard-coded total)
          const prices = await cartPage.getAllPrices();
          return prices.reduce((sum, p) => sum + p, 0);
        });

      await test.step("Fill in customer info", async () => {
        await cartPage.checkout();
        await checkoutPage.fillInfo(
          CUSTOMERS.firstName,
          CUSTOMERS.lastName,
          CUSTOMERS.postalCode,
        );
        await checkoutPage.continue();
      });

      await test.step("Check order overview", async () => {
        await expect(checkoutPage.itemNames).toHaveText([
          PRODUCTS.backpack,
          PRODUCTS.bikeLight,
        ]);
        expect(await checkoutPage.getSubtotal()).toBeCloseTo(expectedTotal, 2);
      });

      await test.step("Finish order", async () => {
        await checkoutPage.finish();
        await expect(checkoutPage.completeHeader).toHaveText(
          "Thank you for your order!",
        );
      });
    },
  );
});

test.describe("Checkout form validation", () => {
  test.beforeEach(async ({ cartPage }) => {
    // Setup only: put 1 product in the cart via localStorage, then go to checkout
    await cartPage.seedCart([PRODUCT_IDS.backpack]);
    await cartPage.open();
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
