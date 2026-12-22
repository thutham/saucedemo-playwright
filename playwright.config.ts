import "dotenv/config"; // load variables from .env into process.env
import { defineConfig, devices } from "@playwright/test";
import { AUTH_FILE } from "./test-data/auth";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI, // fail on CI if a test.only is left behind
  retries: process.env.CI ? 1 : 0, // retry once on CI
  // On CI: "github" shows errors right in the PR; locally: "list" prints each test in the terminal
  reporter: process.env.CI
    ? [["github"], ["html", { open: "never" }]]
    : [["list"], ["html", { open: "never" }]],

  use: {
    baseURL: "https://www.saucedemo.com",
    // saucedemo puts data-test="..." on elements.
    // This makes page.getByTestId("username") look up data-test.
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
        storageState: AUTH_FILE,
      },
      dependencies: ["setup"],
    },
    {
      name: "firefox",
      use: {
        ...devices["Desktop Firefox"],
        storageState: AUTH_FILE,
      },
      dependencies: ["setup"],
    },
    {
      name: "api",
      testDir: "./api",
      use: {
        baseURL: "https://restful-booker.herokuapp.com",
        // This API only answers JSON if we ask for it explicitly
        extraHTTPHeaders: { Accept: "application/json" },
      },
    },
  ],
});
