import { faker } from "@faker-js/faker";
import type { User } from "../api/schemas";

export const UserFactory = {
    create(overrides?: Partial<User>): User {
        const timestamp = String(Date.now());
        return {
            firstName: faker.person.firstName(),
            lastName: faker.person.lastName(),
            email: `test.user.${timestamp}@example.com`,
            password: faker.internet.password({ length: 12 }),
            ...overrides,
        };
    },

    createMany(count: number): User[] {
        return Array.from({ length: count }, () => this.create());
    },

    withInvalidEmail(overrides?: Partial<User>): User {
        return this.create({ email: "invalid-email", ...overrides });
    },

    withWeakPassword(overrides?: Partial<User>): User {
        return this.create({ password: "123", ...overrides });
    },
};
