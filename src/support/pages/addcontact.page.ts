import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./base.page";
import type { Contact } from "../api/schemas";
import { TestConstants } from "../utils";

export class AddContactPage extends BasePage {
    protected readonly url = TestConstants.UI_URLS.ADD_CONTACT;

    private readonly firstNameField: Locator;
    private readonly lastNameField: Locator;
    private readonly birthdateField: Locator;
    private readonly emailField: Locator;
    private readonly phoneField: Locator;
    private readonly street1Field: Locator;
    private readonly street2Field: Locator;
    private readonly cityField: Locator;
    private readonly stateField: Locator;
    private readonly postalCodeField: Locator;
    private readonly countryField: Locator;
    private readonly submitButton: Locator;
    private readonly cancelButton: Locator;

    constructor(page: Page) {
        super(page);
        this.firstNameField = page.getByPlaceholder("First Name");
        this.lastNameField = page.getByPlaceholder("Last Name");
        this.birthdateField = page.getByPlaceholder("yyyy-MM-dd");
        this.emailField = page.getByPlaceholder("example@email.com");
        this.phoneField = page.getByPlaceholder("8005551234");
        this.street1Field = page.getByPlaceholder("Address 1");
        this.street2Field = page.getByPlaceholder("Address 2");
        this.cityField = page.getByPlaceholder("City");
        this.stateField = page.getByPlaceholder("State or Province");
        this.postalCodeField = page.getByPlaceholder("Postal Code");
        this.countryField = page.getByPlaceholder("Country");
        this.submitButton = page.getByRole("button", { name: "Submit" });
        this.cancelButton = page.getByRole("button", { name: "Cancel" });
    }

    async fillContactForm(contact: Contact): Promise<void> {
        await this.firstNameField.fill(contact.firstName);
        await this.lastNameField.fill(contact.lastName);
        await this.birthdateField.fill(contact.birthdate);
        await this.emailField.fill(contact.email);
        await this.phoneField.fill(contact.phone);
        await this.street1Field.fill(contact.street1);
        await this.street2Field.fill(contact.street2);
        await this.cityField.fill(contact.city);
        await this.stateField.fill(contact.stateProvince);
        await this.postalCodeField.fill(contact.postalCode);
        await this.countryField.fill(contact.country);
    }

    async submitForm(): Promise<void> {
        await this.submitButton.click();
    }

    async createContact(contact: Contact): Promise<void> {
        await this.fillContactForm(contact);
        await this.submitButton.waitFor({ state: "visible" });
        await this.submitForm();
    }

    async cancel(): Promise<void> {
        await this.cancelButton.click();
    }
}
