export const TestConstants = {
    // API endpoints
    API_ENDPOINTS: {
        BASE_URL: process.env.API_BASE_URL ?? "https://thinking-tester-contact-list.herokuapp.com",
        USERS: "/users",
        LOGIN: "/users/login",
        CONTACTS: "/contacts",
    },

    // UI URLs
    UI_URLS: {
        BASE_URL: process.env.UI_BASE_URL ?? "https://thinking-tester-contact-list.herokuapp.com",
        REGISTER: "/addUser",
        LOGIN: "/login",
        CONTACT_LIST: "/contactList",
        ADD_CONTACT: "/addContact",
        CONTACT_DETAILS: "/contactDetails",
    },

    // Timeouts
    TIMEOUTS: {
        SHORT: 5000,
        MEDIUM: 10000,
        LONG: 30000,
    },
} as const;

export const API_ERRORS = {
    AUTH: {
        INVALID_CREDENTIALS: "Invalid email or password",
        UNAUTHORIZED: "Please authenticate.",
        EMAIL_TAKEN: "Email address is already in use",
    },
    VALIDATION: {
        INVALID_EMAIL: "Email is invalid",
    },
} as const;

export const TABLE_COLUMNS = {
    NAME: 1,
    BIRTHDATE: 2,
    EMAIL: 3,
    PHONE: 4,
    ADDRESS: 5,
    CITY_STATE: 6,
    COUNTRY: 7,
};
