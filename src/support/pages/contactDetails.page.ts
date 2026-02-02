import type { Locator, Page } from "@playwright/test";
import { expect } from "@playwright/test";
import { BasePage } from "./base.page";
import type { Contact } from "../api/schemas";
import { TestConstants } from "../utils";

export class ContactDetailsPage extends BasePage {
    protected readonly url = TestConstants.UI_URLS.CONTACT_DETAILS;

    readonly editButton: Locator;
    readonly deleteButton: Locator;
    readonly returnButton: Locator;

    // Display fields
    readonly firstNameDisplay: Locator;
    readonly lastNameDisplay: Locator;
    readonly birthdateDisplay: Locator;
    readonly emailDisplay: Locator;
    readonly phoneDisplay: Locator;
    readonly street1Display: Locator;
    readonly street2Display: Locator;
    readonly cityDisplay: Locator;
    readonly stateDisplay: Locator;
    readonly postalCodeDisplay: Locator;
    readonly countryDisplay: Locator;

    readonly contactDetailsHeading: Locator;

    constructor(page: Page) {
        super(page);
        this.editButton = page.getByRole("button", { name: "Edit Contact" });
        this.deleteButton = page.getByRole("button", { name: "Delete Contact" });
        this.returnButton = page.getByRole("button", { name: "Return to Contact List" });

        // Display spans by ID
        this.firstNameDisplay = page.locator("#firstName");
        this.lastNameDisplay = page.locator("#lastName");
        this.birthdateDisplay = page.locator("#birthdate");
        this.emailDisplay = page.locator("#email");
        this.phoneDisplay = page.locator("#phone");
        this.street1Display = page.locator("#street1");
        this.street2Display = page.locator("#street2");
        this.cityDisplay = page.locator("#city");
        this.stateDisplay = page.locator("#stateProvince");
        this.postalCodeDisplay = page.locator("#postalCode");
        this.countryDisplay = page.locator("#country");

        this.contactDetailsHeading = page.getByRole("heading", { name: "Contact Details" });
    }

    override async waitForPageLoad() {
        await this.contactDetailsHeading.waitFor({ state: "visible" });
    }

    async clickEdit(): Promise<void> {
        await this.page.waitForLoadState("networkidle");
        await this.editButton.click();
    }

    async getDisplayedContact(): Promise<Partial<Contact>> {
        await this.page.waitForLoadState("networkidle");
        await this.firstNameDisplay.waitFor({ state: "visible" });
        return {
            firstName: (await this.firstNameDisplay.textContent()) ?? undefined,
            lastName: (await this.lastNameDisplay.textContent()) ?? undefined,
            birthdate: (await this.birthdateDisplay.textContent()) ?? undefined,
            email: (await this.emailDisplay.textContent()) ?? undefined,
            phone: (await this.phoneDisplay.textContent()) ?? undefined,
            street1: (await this.street1Display.textContent()) ?? undefined,
            street2: (await this.street2Display.textContent()) ?? undefined,
            city: (await this.cityDisplay.textContent()) ?? undefined,
            stateProvince: (await this.stateDisplay.textContent()) ?? undefined,
            postalCode: (await this.postalCodeDisplay.textContent()) ?? undefined,
            country: (await this.countryDisplay.textContent()) ?? undefined,
        };
    }

    async expectToMatchContact(contact: Partial<Contact>): Promise<void> {
        if (contact.firstName !== undefined) {
            await expect(this.firstNameDisplay).toHaveText(contact.firstName);
        }
        if (contact.lastName !== undefined) {
            await expect(this.lastNameDisplay).toHaveText(contact.lastName);
        }
        if (contact.birthdate !== undefined) {
            await expect(this.birthdateDisplay).toHaveText(contact.birthdate);
        }
        if (contact.email !== undefined) {
            await expect(this.emailDisplay).toHaveText(contact.email.toLowerCase());
        }
        if (contact.phone !== undefined) {
            await expect(this.phoneDisplay).toHaveText(contact.phone);
        }
        if (contact.street1 !== undefined) {
            await expect(this.street1Display).toHaveText(contact.street1);
        }
        if (contact.street2 !== undefined) {
            await expect(this.street2Display).toHaveText(contact.street2);
        }
        if (contact.city !== undefined) {
            await expect(this.cityDisplay).toHaveText(contact.city);
        }
        if (contact.stateProvince !== undefined) {
            await expect(this.stateDisplay).toHaveText(contact.stateProvince);
        }
        if (contact.postalCode !== undefined) {
            await expect(this.postalCodeDisplay).toHaveText(contact.postalCode);
        }
        if (contact.country !== undefined) {
            await expect(this.countryDisplay).toHaveText(contact.country);
        }
    }
}
