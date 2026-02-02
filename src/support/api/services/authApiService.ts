import { z } from "zod";
import { TestConstants } from "../../utils";

import { BaseApiService } from "./baseApiService";

import {
    AuthResponseSchema,
    type AuthResponse,
    type ApiResponseTypes,
    type User,
} from "../schemas";

export class AuthApiService extends BaseApiService {
    async register(user: User): Promise<ApiResponseTypes<AuthResponse>> {
        const response = await this.post(TestConstants.API_ENDPOINTS.USERS, {
            data: {
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                password: user.password,
            },
        });
        return this.parseWithSchema(response, AuthResponseSchema);
    }

    async login(email: string, password: string): Promise<ApiResponseTypes<AuthResponse>> {
        const response = await this.post(TestConstants.API_ENDPOINTS.LOGIN, {
            data: { email, password },
        });
        return this.parseWithSchema(response, AuthResponseSchema);
    }

    async deleteUser(token: string): Promise<ApiResponseTypes<null>> {
        const response = await this.delete(`${TestConstants.API_ENDPOINTS.USERS}/me`, { token });
        return this.parseWithSchema(response, z.null());
    }
}
