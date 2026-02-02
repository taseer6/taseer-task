import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./base.page";
import type { Contact } from "../api/schemas";
import { TestConstants } from "../utils/constants";

export class EditContactPage extends BasePage {
    protected readonly url = TestConstants.UI_URLS.CONTACT_DETAILS;

    private readonly firstNameField: Locator;
    private readonly lastNameField: Locator;
    private readonly emailField: Locator;
    private readonly phoneField: Locator;
    private readonly cityField: Locator;
    private readonly submitButton: Locator;
    private readonly cancelButton: Locator;

    constructor(page: Page) {
        super(page);
        this.firstNameField = page.locator("#firstName");
        this.lastNameField = page.locator("#lastName");
        this.emailField = page.locator("#email");
        this.phoneField = page.locator("#phone");
        this.cityField = page.locator("#city");
        this.submitButton = page.getByRole("button", { name: "Submit" });
        this.cancelButton = page.getByRole("button", { name: "Cancel" });
    }

    async updateField(field: Locator, value: string): Promise<void> {
        await field.fill(value);
    }

    async updateFirstName(value: string): Promise<void> {
        await this.updateField(this.firstNameField, value);
    }

    async updateLastName(value: string): Promise<void> {
        await this.updateField(this.lastNameField, value);
    }

    async updateEmail(value: string): Promise<void> {
        await this.updateField(this.emailField, value);
    }

    async updatePhone(value: string): Promise<void> {
        await this.updateField(this.phoneField, value);
    }

    async updateCity(value: string): Promise<void> {
        await this.updateField(this.cityField, value);
    }

    async updateContact(updates: Partial<Contact>): Promise<void> {
        if (updates.firstName) await this.updateFirstName(updates.firstName);
        if (updates.lastName) await this.updateLastName(updates.lastName);
        if (updates.email) await this.updateEmail(updates.email);
        if (updates.phone) await this.updatePhone(updates.phone);
        if (updates.city) await this.updateCity(updates.city);
    }

    async submitChanges(): Promise<void> {
        await this.submitButton.click();
    }

    async cancel(): Promise<void> {
        await this.cancelButton.click();
    }
}
