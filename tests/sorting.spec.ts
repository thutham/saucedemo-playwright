import { test, expect } from "../fixtures/pages";

test.describe("Sorting", () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.open();
  });

  test("should sort products by name from A to Z by default", async ({
    inventoryPage,
  }) => {
    const actual = await inventoryPage.getAllNames();
    const expected = [...actual].sort();

    expect(actual).toEqual(expected);
  });

  test("should sort products by name from Z to A", async ({
    inventoryPage,
  }) => {
    await inventoryPage.sortBy("za");

    const actual = await inventoryPage.getAllNames();
    const expected = [...actual].sort().reverse();

    expect(actual).toEqual(expected);
  });

  test("should sort products by price from low to high", async ({
    inventoryPage,
  }) => {
    await inventoryPage.sortBy("lohi");

    const actual = await inventoryPage.getAllPrices();
    const expected = [...actual].sort((a, b) => a - b);

    expect(actual).toEqual(expected);
  });

  test("should sort products by price from high to low", async ({
    inventoryPage,
  }) => {
    await inventoryPage.sortBy("hilo");

    const actual = await inventoryPage.getAllPrices();
    const expected = [...actual].sort((a, b) => b - a);

    expect(actual).toEqual(expected);
  });
});
