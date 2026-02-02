import { test as base } from "@playwright/test";
import type { Page } from "@playwright/test";
import { RegistrationPage, ContactListPage } from "../pages";
import { UserFactory } from "../factories";
import type { User } from "../api/schemas";

interface AuthFixtures {
    registeredUser: User;
    authenticatedUser: {
        user: User;
        page: Page;
    };
}

export const test = base.extend<AuthFixtures>({
    registeredUser: async ({ page }, use) => {
        const user = UserFactory.create();
        const registrationPage = new RegistrationPage(page);

        // Register the user
        await registrationPage.navigate();
        await registrationPage.registerUser(user);

        await use(user);
    },

    authenticatedUser: async ({ registeredUser, page }, use) => {
        const user = registeredUser;

        // Wait for successful login
        const contactListPage = new ContactListPage(page);
        await contactListPage.heading.waitFor({ state: "visible" });

        // Provide authenticated context to the test
        await use({ user, page });
    },
});

export { expect } from "@playwright/test";
