import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
    forbidOnly: !!process.env.CI,       // quên để test.only thì CI báo lỗi
  retries: process.env.CI ? 1 : 0,    // CI cho chạy lại 1 lần nếu fail
  reporter: [["list"], ["html", { open: "never" }]],

  use: {
    baseURL: "https://www.saucedemo.com",
    // saucedemo gắn thuộc tính data-test="..." lên phần tử.
    // Dòng này giúp page.getByTestId("username") tìm theo data-test.
    testIdAttribute: "data-test",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },

    projects: [
    { name: "setup", testMatch: /.*\.setup\.ts/ },
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        storageState: "playwright/.auth/standard-user.json",
      },
      dependencies: ["setup"],
    },
  ],
});
