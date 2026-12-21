import { test, expect } from "../fixtures/pages";
import { PRODUCTS } from "../test-data/products";

test.describe("Product Detail", () => {
  // Already logged in via storageState (see auth.setup.ts): just open the page.
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.open();
  });
  const products = [
    PRODUCTS.backpack,
    PRODUCTS.bikeLight,
    PRODUCTS.fleeceJacket,
  ];

  for (const name of products) {
    test(`should show correct name and price for ${name}`, async ({
      inventoryPage,
      productDetailPage,
    }) => {
      // 1. Read the price on the Products page
      const itemPrice = await inventoryPage.getPriceOf(name);
      // 2. Open the product detail page
      await inventoryPage.openProduct(name);
      // 3. Check name and price on the detail page
      await expect(productDetailPage.productName).toHaveText(name);
      expect(await productDetailPage.getPrice()).toBe(itemPrice);
    });
  }
  test(`should add correct product to cart from detail page`, { tag: "@smoke" }, async ({
    inventoryPage,
    productDetailPage,
  }) => {
    // 1. Open the product detail page
    await inventoryPage.openProduct(PRODUCTS.backpack);

    await expect(productDetailPage.productName).toHaveText(PRODUCTS.backpack);
    await productDetailPage.addToCart();
    await expect(inventoryPage.cartBadge).toHaveText("1");

    await expect(productDetailPage.removeFromCartBtn).toBeVisible();
  });
  test(`should remove product from cart on detail page`, async ({
    inventoryPage,
    productDetailPage,
  }) => {
    // 1. Open the product detail page
    await inventoryPage.openProduct(PRODUCTS.backpack);

    await expect(productDetailPage.productName).toHaveText(PRODUCTS.backpack);
    await productDetailPage.addToCart();
    await expect(inventoryPage.cartBadge).toHaveText("1");
    await productDetailPage.removeFromCart();

    await expect(inventoryPage.cartBadge).toBeHidden();
    await expect(productDetailPage.addToCartBtn).toBeVisible();
  });
  test(`should go back to Products page`, async ({
    inventoryPage,
    productDetailPage,
    page,
  }) => {
    // 1. Open the product detail page
    await inventoryPage.openProduct(PRODUCTS.backpack);

    await expect(productDetailPage.productName).toHaveText(PRODUCTS.backpack);
    await productDetailPage.backToProducts();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText("Products");
  });
  test(`should open product detail directly by id`, async ({ productDetailPage }) => {
    // 1. Open the product detail page
    await productDetailPage.openById(4);

    await expect(productDetailPage.productName).toHaveText(PRODUCTS.backpack);
  });
});
