import { z } from "zod";
import { TestConstants } from "../../utils";
import { BaseApiService } from "./baseApiService";
import {
    ContactResponseSchema,
    ContactResponseArraySchema,
    type Contact,
    type ContactResponse,
    type CreateContactRequest,
    type ApiResponseTypes,
} from "../schemas";

export class ContactsApiService extends BaseApiService {
    async createContact(
        contact: CreateContactRequest,
        token: string
    ): Promise<ApiResponseTypes<ContactResponse>> {
        const response = await this.post(TestConstants.API_ENDPOINTS.CONTACTS, {
            data: contact,
            token,
        });
        return this.parseWithSchema(response, ContactResponseSchema);
    }

    async getContacts(token: string): Promise<ApiResponseTypes<ContactResponse[]>> {
        const response = await this.get(TestConstants.API_ENDPOINTS.CONTACTS, { token });
        return this.parseWithSchema(response, ContactResponseArraySchema);
    }

    async getContact(contactId: string, token: string): Promise<ApiResponseTypes<ContactResponse>> {
        const response = await this.get(`${TestConstants.API_ENDPOINTS.CONTACTS}/${contactId}`, {
            token,
        });
        return this.parseWithSchema(response, ContactResponseSchema);
    }

    async updateContact(
        contactId: string,
        updates: Partial<Contact>,
        token: string
    ): Promise<ApiResponseTypes<ContactResponse>> {
        const response = await this.put(`${TestConstants.API_ENDPOINTS.CONTACTS}/${contactId}`, {
            data: updates,
            token,
        });
        return this.parseWithSchema(response, ContactResponseSchema);
    }

    async deleteContact(contactId: string, token: string): Promise<ApiResponseTypes<null>> {
        const response = await this.delete(`${TestConstants.API_ENDPOINTS.CONTACTS}/${contactId}`, {
            token,
        });
        return this.parseWithSchema(response, z.null());
    }
}
