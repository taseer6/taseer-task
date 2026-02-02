import { test, expect } from "../../support/fixtures/api.fixture";
import { ContactFactory } from "../../support/factories";
import { StatusCodes } from "http-status-codes";

test.describe("Contacts API", () => {
    test("should create a new contact", async ({ registeredUserWithToken, contactsApi }) => {
        const { token } = registeredUserWithToken;
        const testContact = ContactFactory.create();

        const { status, data } = await contactsApi.createContact(testContact, token);
        expect(status).toBe(StatusCodes.CREATED);

        // Verify contact is created by retrieving it via API
        const getResult = await contactsApi.getContact(data._id, token);
        expect(getResult.status).toBe(StatusCodes.OK);
        expect(getResult.data._id).toBe(data._id);
        expect(getResult.data.firstName).toBe(testContact.firstName);
        expect(getResult.data.lastName).toBe(testContact.lastName);
        expect(getResult.data.birthdate).toBe(testContact.birthdate);
        expect(getResult.data.email).toBe(testContact.email.toLowerCase());
        expect(getResult.data.phone).toBe(testContact.phone);
        expect(getResult.data.street1).toBe(testContact.street1);
        expect(getResult.data.street2).toBe(testContact.street2);
        expect(getResult.data.city).toBe(testContact.city);
        expect(getResult.data.stateProvince).toBe(testContact.stateProvince);
        expect(getResult.data.postalCode).toBe(testContact.postalCode);
        expect(getResult.data.country).toBe(testContact.country);
        expect(getResult.data.owner).toBeDefined();
    });

    test("should delete a contact", async ({ registeredUserWithToken, contactsApi }) => {
        const { token } = registeredUserWithToken;
        const testContact = ContactFactory.create();

        // Create a contact first
        const { data: created } = await contactsApi.createContact(testContact, token);

        const { status } = await contactsApi.deleteContact(created._id, token);
        expect(status).toBe(StatusCodes.OK);

        // Verify contact is deleted
        const getResult = await contactsApi.getContact(created._id, token);
        expect(getResult.status).toBe(StatusCodes.NOT_FOUND);
    });
});
