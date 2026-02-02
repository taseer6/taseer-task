import type { Page } from "@playwright/test";

export abstract class BasePage {
    protected readonly page: Page;
    protected abstract readonly url: string;

    protected constructor(page: Page) {
        this.page = page;
    }

    async navigate(): Promise<void> {
        await this.page.goto(this.url, { waitUntil: "domcontentloaded" });
    }

    async waitForPageLoad(): Promise<void> {
        await this.page.waitForLoadState("domcontentloaded");
    }
}
