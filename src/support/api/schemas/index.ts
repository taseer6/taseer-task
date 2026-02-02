import { z } from "zod";
import type { APIResponse } from "@playwright/test";

export const UserSchema = z.object({
    firstName: z.string(),
    lastName: z.string(),
    email: z.string(),
    password: z.string(),
});

export const AuthUserSchema = z.object({
    _id: z.string(),
    firstName: z.string(),
    lastName: z.string(),
    email: z.string(),
});

export const AuthResponseSchema = z.object({
    token: z.string(),
    user: AuthUserSchema,
});

// Contact Schemas
export const ContactSchema = z.object({
    firstName: z.string(),
    lastName: z.string(),
    birthdate: z.string(),
    email: z.string(),
    phone: z.string(),
    street1: z.string(),
    street2: z.string(),
    city: z.string(),
    stateProvince: z.string(),
    postalCode: z.string(),
    country: z.string(),
});

export const ContactResponseSchema = ContactSchema.extend({
    _id: z.string(),
    owner: z.string(),
});

export const CreateContactRequestSchema = z.object({
    firstName: z.string(),
    lastName: z.string(),
    birthdate: z.string().optional(),
    email: z.string().optional(),
    phone: z.string().optional(),
    street1: z.string().optional(),
    street2: z.string().optional(),
    city: z.string().optional(),
    stateProvince: z.string().optional(),
    postalCode: z.string().optional(),
    country: z.string().optional(),
});

export const ContactResponseArraySchema = z.array(ContactResponseSchema);

export type User = z.infer<typeof UserSchema>;
export type AuthUser = z.infer<typeof AuthUserSchema>;
export type AuthResponse = z.infer<typeof AuthResponseSchema>;
export type Contact = z.infer<typeof ContactSchema>;
export type ContactResponse = z.infer<typeof ContactResponseSchema>;
export type CreateContactRequest = z.infer<typeof CreateContactRequestSchema>;

export interface ApiResponseTypes<T> {
    /** HTTP status code */
    status: number;
    /** Parsed response data */
    data: T;
    /** Whether the response status is 2xx */
    ok: boolean;
    /** Original Playwright APIResponse for backward compatibility */
    raw: APIResponse;
}
