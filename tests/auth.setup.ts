import { test as setup } from "../fixtures/pages";
import { USERS } from "../test-data/users";
import { AUTH_FILE } from "../test-data/auth";

setup("log in as standard_user", async ({ loginPage, page }) => {
  await loginPage.loginAs(USERS.standard);
  await page.waitForURL(/inventory\.html/);

  // Save cookies + localStorage to a file
  await page.context().storageState({ path: AUTH_FILE });
});