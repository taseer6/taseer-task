import type { Contact } from "../api/schemas";
import { faker } from "@faker-js/faker";

export const ContactFactory = {
    create(overrides?: Partial<Contact>): Contact {
        return {
            firstName: faker.person.firstName(),
            lastName: faker.person.lastName(),
            birthdate:
                faker.date
                    .birthdate({ min: 1950, max: 2005, mode: "year" })
                    .toISOString()
                    .split("T")[0] ?? "2000-01-01",
            email: faker.internet.email(),
            phone: faker.string.numeric(10),
            street1: faker.location.streetAddress(),
            street2: faker.location.secondaryAddress(),
            city: faker.location.city(),
            stateProvince: faker.location.state(),
            postalCode: faker.location.zipCode("#####"),
            country: faker.location.country(),
            ...overrides,
        };
    },

    createMany(count: number): Contact[] {
        return Array.from({ length: count }, () => this.create());
    },
};
