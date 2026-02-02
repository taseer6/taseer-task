import { test, expect } from "../../support/fixtures/auth.fixture";
import { ContactListPage, LoginPage } from "../../support/pages";

test.describe("User Registration", () => {
    test("should register a new user and verify login works", async ({ registeredUser, page }) => {
        // User is automatically registered via fixture
        const loginPage = new LoginPage(page);
        const contactListPage = new ContactListPage(page);
        await loginPage.navigate();
        await loginPage.login(registeredUser.email, registeredUser.password);

        // Verify login was successful by checking Contact List heading
        // there could be other ways to verify login success
        await expect(contactListPage.contactListHeading).toBeVisible();
    });
});
