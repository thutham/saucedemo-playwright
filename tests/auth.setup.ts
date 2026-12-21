import { test as setup } from "../fixtures/pages";
import { USERS } from "../test-data/users";

export const AUTH_FILE = "playwright/.auth/standard-user.json";

setup("log in as standard_user", async ({ loginPage, page }) => {
  await loginPage.loginAs(USERS.standard);
  await page.waitForURL(/inventory\.html/);

  // Save cookies + localStorage to a file
  await page.context().storageState({ path: AUTH_FILE });
});