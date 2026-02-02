import { test, expect } from "../../support/fixtures/auth.fixture";
import {
    ContactListPage,
    AddContactPage,
    ContactDetailsPage,
    EditContactPage,
} from "../../support/pages";
import { ContactFactory } from "../../support/factories";

test.describe("Contact Management", () => {
    test("should create a new contact and verify it appears in the list", async ({
        authenticatedUser,
    }) => {
        const { page } = authenticatedUser;
        const contactListPage = new ContactListPage(page);
        const addContactPage = new AddContactPage(page);

        await contactListPage.navigate();
        await contactListPage.clickAddContact();

        const contact = ContactFactory.create();
        await addContactPage.createContact(contact);

        await expect(contactListPage.heading).toBeVisible();
        const contactRow = contactListPage.getContactRow(contact.firstName, contact.lastName);

        // due to extensive fields, defined a method to compare contact details
        await contactRow.expectToMatchContact(contact);
    });

    test("should edit an existing contact and verify changes are reflected", async ({
        authenticatedUser,
    }) => {
        const { page } = authenticatedUser;
        const contactListPage = new ContactListPage(page);
        const addContactPage = new AddContactPage(page);
        const contactDetailsPage = new ContactDetailsPage(page);
        const editContactPage = new EditContactPage(page);
        const originalContact = ContactFactory.create();
        const updatedContact = { firstName: "Updated", lastName: "Contact" };

        await contactListPage.navigate();
        await contactListPage.clickAddContact();

        await addContactPage.createContact(originalContact);
        await contactListPage.clickContact(originalContact.firstName, originalContact.lastName);

        await contactDetailsPage.clickEdit();
        await editContactPage.updateContact(updatedContact);
        await editContactPage.submitChanges();
        await expect(contactDetailsPage.contactDetailsHeading).toBeVisible();

        // due to extensive fields, defined a method to compare contact details
        await contactDetailsPage.expectToMatchContact(updatedContact);
    });
});
