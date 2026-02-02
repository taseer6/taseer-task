import type { Locator, Page } from "@playwright/test";
import { expect } from "@playwright/test";
import { BasePage } from "./base.page";
import { TestConstants, TABLE_COLUMNS } from "../utils/constants";
import type { Contact } from "../api/schemas";

export class ContactRow {
    readonly name: Locator;
    readonly birthdate: Locator;
    readonly email: Locator;
    readonly phone: Locator;
    readonly address: Locator;
    readonly cityState: Locator;
    readonly country: Locator;

    constructor(private readonly row: Locator) {
        this.name = row.locator("td").nth(TABLE_COLUMNS.NAME);
        this.birthdate = row.locator("td").nth(TABLE_COLUMNS.BIRTHDATE);
        this.email = row.locator("td").nth(TABLE_COLUMNS.EMAIL);
        this.phone = row.locator("td").nth(TABLE_COLUMNS.PHONE);
        this.address = row.locator("td").nth(TABLE_COLUMNS.ADDRESS);
        this.cityState = row.locator("td").nth(TABLE_COLUMNS.CITY_STATE);
        this.country = row.locator("td").nth(TABLE_COLUMNS.COUNTRY);
    }

    async expectToMatchContact(contact: Contact): Promise<void> {
        await expect(this.name).toHaveText(`${contact.firstName} ${contact.lastName}`);
        await expect(this.birthdate).toHaveText(contact.birthdate);
        await expect(this.email).toHaveText(contact.email.toLowerCase());
        await expect(this.phone).toHaveText(contact.phone);
        await expect(this.country).toHaveText(contact.country);
    }

    async click(): Promise<void> {
        await this.row.click();
    }
}

export class ContactListPage extends BasePage {
    protected readonly url = TestConstants.UI_URLS.CONTACT_LIST;

    readonly heading: Locator;
    readonly addContactButton: Locator;
    readonly contactTable: Locator;
    readonly logoutButton: Locator;
    readonly contactListHeading: Locator;
    constructor(page: Page) {
        super(page);
        this.heading = page.getByRole("heading", { name: "Contact List" });
        this.addContactButton = page.getByRole("button", { name: "Add a New Contact" });
        this.contactTable = page.locator("table#myTable");
        this.logoutButton = page.getByRole("button", { name: "Logout" });
        this.contactListHeading = page.getByRole("heading", { name: "Contact List" });
    }

    async clickAddContact(): Promise<void> {
        await this.addContactButton.click();
    }

    getContactRow(firstName: string, lastName: string): ContactRow {
        const row = this.contactTable
            .locator("tr")
            .filter({ hasText: `${firstName} ${lastName}` })
            .first();
        return new ContactRow(row);
    }

    async clickContact(firstName: string, lastName: string): Promise<void> {
        const contactRow = this.getContactRow(firstName, lastName);
        await contactRow.click();
    }
}
