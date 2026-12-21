import { test, expect } from "../fixtures/pages";
import { USERS } from "../test-data/users";
import { CUSTOMERS } from "../test-data/customers";
import { PRODUCTS } from "../test-data/products";

test.use({ storageState: { cookies: [], origins: [] } });

test.describe("Known bugs", () => {
  test(
    "problem_user should sort products by price from low to high",
    {
      annotation: {
        type: "issue",
        description: "BUG-001: sorting does nothing",
      },
    },
    async ({ loginPage, inventoryPage }) => {
      test.fail(); // Known bug BUG-001. Remove this line when the bug is fixed.

      await loginPage.loginAs(USERS.problem);
      await inventoryPage.sortBy("lohi");

      const actual = await inventoryPage.getAllPrices();
      const expected = [...actual].sort((a, b) => a - b);
      expect(actual).toEqual(expected);
    },
  );
  test(
    "problem_user should add selected product to cart",
    {
      annotation: {
        type: "issue",
        description: "BUG-002: add to cart does nothing",
      },
    },
    async ({ loginPage, inventoryPage }) => {
      test.fail(); // Known bug BUG-002. Remove this line when the bug is fixed.

      await loginPage.loginAs(USERS.problem);
      await inventoryPage.addToCart(PRODUCTS.boltTShirt);
      await expect(inventoryPage.cartBadge).toHaveText("1");
    },
  );
  test(
    "problem_user should enter Last Name into Last Name field",
    {
      annotation: {
        type: "issue",
        description: "BUG-003: last name is typed into first name",
      },
    },
    async ({ loginPage, inventoryPage, cartPage, checkoutPage }) => {
      test.fail(); // Known bug BUG-003. Remove this line when the bug is fixed.

      await loginPage.loginAs(USERS.problem);
      await inventoryPage.addToCart(PRODUCTS.backpack);
      await inventoryPage.goToCart();
      await cartPage.checkout();

      await checkoutPage.fillInfo(
        CUSTOMERS.firstName,
        CUSTOMERS.lastName,
        CUSTOMERS.postalCode,
      );

      await expect(checkoutPage.lastNameInput).toHaveValue(CUSTOMERS.lastName);
    },
  );
});
