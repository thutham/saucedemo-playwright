import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";

/**
 * Fixture: test chỉ cần ghi tên ở tham số, ví dụ
 *   test("...", async ({ loginPage, inventoryPage }) => { ... })
 * Playwright tự tạo object MỚI cho từng test (mỗi test một trình duyệt sạch).
 *
 * Khi tạo Page Object mới (ví dụ CartPage), nhớ thêm vào đây.
 */
type Pages = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
});

export { expect };
