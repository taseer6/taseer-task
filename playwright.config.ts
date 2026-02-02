import { defineConfig, devices } from "@playwright/test";
import { TestConstants } from "./src/support/utils";

export default defineConfig({
    testDir: "./src/tests",
    testMatch: "**/*.spec.ts",
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 1 : undefined,
    outputDir: "./src/test-results",
    reporter: process.env.CI ? [["blob"]] : [["html", { outputFolder: "./src/reports" }]],
    use: {
        baseURL: TestConstants.UI_URLS.BASE_URL,
        trace: "on-first-retry",
        video: "retain-on-failure",
    },

    projects: [
        {
            name: "chromium",
            use: { ...devices["Desktop Chrome"] },
        },
    ],
});
