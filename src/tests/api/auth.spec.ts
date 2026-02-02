import { test, expect } from "../../support/fixtures/api.fixture";
import { StatusCodes } from "http-status-codes";

test.describe("Auth API", () => {
    test("should login with valid credentials and return a token", async ({
        registeredUserWithToken,
        authApi,
    }) => {
        const { status, data } = await authApi.login(
            registeredUserWithToken.user.email,
            registeredUserWithToken.user.password
        );

        expect(status).toBe(StatusCodes.OK);
        expect(data.token).toBeDefined();
        expect(typeof data.token).toBe("string");
        expect(data.token.length).toBeGreaterThan(0);
    });
});
