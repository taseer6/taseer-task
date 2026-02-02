import { TestConstants } from "../utils";

export const Config = {
    BASE_URL: TestConstants.API_ENDPOINTS.BASE_URL,
    DEFAULT_TIMEOUT: TestConstants.TIMEOUTS.SHORT,
    DEFAULT_HEADERS: {
        "Content-Type": "application/json",
        Accept: "application/json",
    } as Record<string, string>,

    getAuthHeader(token: string): Record<string, string> {
        return { Authorization: `Bearer ${token}` };
    },

    buildHeaders(token?: string, custom?: Record<string, string>): Record<string, string> {
        return {
            ...this.DEFAULT_HEADERS,
            ...(token ? this.getAuthHeader(token) : {}),
            ...custom,
        };
    },
} as const;
