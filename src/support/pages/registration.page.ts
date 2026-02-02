import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./base.page";
import { TestConstants } from "../utils";
import type { User } from "../api/schemas";

export class RegistrationPage extends BasePage {
    protected readonly url = TestConstants.UI_URLS.REGISTER;

    private readonly firstNameField: Locator;
    private readonly lastNameField: Locator;
    private readonly emailField: Locator;
    private readonly passwordField: Locator;
    private readonly submitButton: Locator;
    private readonly cancelButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        super(page);
        this.firstNameField = page.getByPlaceholder("First Name");
        this.lastNameField = page.getByPlaceholder("Last Name");
        this.emailField = page.getByPlaceholder("Email");
        this.passwordField = page.getByPlaceholder("Password");
        this.submitButton = page.getByRole("button", { name: "Submit" });
        this.cancelButton = page.getByRole("button", { name: "Cancel" });
        this.errorMessage = page.locator("#error");
    }

    async registerUser(user: User): Promise<void> {
        await this.firstNameField.fill(user.firstName);
        await this.lastNameField.fill(user.lastName);
        await this.emailField.fill(user.email);
        await this.passwordField.fill(user.password);
        await this.submitButton.click();
    }

    async cancel(): Promise<void> {
        await this.cancelButton.click();
    }
}
