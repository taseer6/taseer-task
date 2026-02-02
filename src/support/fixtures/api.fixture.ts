import { test as base } from "@playwright/test";
import { AuthApiService, ContactsApiService } from "../api";
import { UserFactory } from "../factories";
import type { AuthResponse, User } from "../api/schemas";

interface ApiFixtures {
    authApi: AuthApiService;
    contactsApi: ContactsApiService;
    testUser: User;
    registeredUserWithToken: {
        user: User;
        token: string;
        authResponse: AuthResponse;
    };
}

export const test = base.extend<ApiFixtures>({
    authApi: async ({ request }, use) => {
        await use(new AuthApiService(request));
    },

    contactsApi: async ({ request }, use) => {
        await use(new ContactsApiService(request));
    },

    // eslint-disable-next-line no-empty-pattern
    testUser: async ({}, use) => {
        await use(UserFactory.create());
    },

    registeredUserWithToken: async ({ authApi, testUser }, use) => {
        const { data: authResponse } = await authApi.register(testUser);

        await use({
            user: testUser,
            token: authResponse.token,
            authResponse,
        });

        // Cleanup: delete the user after the test
        await authApi.deleteUser(authResponse.token);
    },
});

export { expect } from "@playwright/test";
