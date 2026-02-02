import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./base.page";
import { TestConstants } from "../utils";

export class LoginPage extends BasePage {
    protected readonly url = TestConstants.UI_URLS.LOGIN;

    private readonly emailField: Locator;
    private readonly passwordField: Locator;
    private readonly submitButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        super(page);
        this.emailField = page.getByPlaceholder("Email");
        this.passwordField = page.getByPlaceholder("Password");
        this.submitButton = page.getByRole("button", { name: "Submit" });
        this.errorMessage = page.locator("#error");
    }

    async login(email: string, password: string): Promise<void> {
        await this.emailField.fill(email);
        await this.passwordField.fill(password);
        await this.submitButton.click();
    }
}
