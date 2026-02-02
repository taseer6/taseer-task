import type { APIRequestContext, APIResponse } from "@playwright/test";
import { type z } from "zod";
import { Config } from "../config";
import type { ApiResponseTypes } from "../schemas";

export interface RequestOptions {
    data?: unknown;
    headers?: Record<string, string>;
    params?: Record<string, string | number | boolean>;
    timeout?: number;
    token?: string;
}

export abstract class BaseApiService {
    constructor(
        protected readonly request: APIRequestContext,
        protected readonly baseUrl: string = Config.BASE_URL
    ) {}

    protected async send(
        method: "get" | "post" | "put" | "patch" | "delete",
        endpoint: string,
        options: RequestOptions = {}
    ): Promise<APIResponse> {
        const url = `${this.baseUrl}${endpoint}`;
        const headers = Config.buildHeaders(options.token, options.headers);

        try {
            return await this.request[method](url, {
                data: options.data,
                params: options.params,
                headers,
                timeout: options.timeout ?? Config.DEFAULT_TIMEOUT,
            });
        } catch (error) {
            //TODO: link with the report
            const message = `Network error during ${method.toUpperCase()} ${url}`;
            if (error instanceof Error) {
                error.message = `${message}: ${error.message}`;
                throw error;
            }
            throw new Error(`${message}: ${String(error)}`);
        }
    }

    // ============================================================
    // HTTP Methods
    // ============================================================

    protected async get(endpoint: string, options?: RequestOptions): Promise<APIResponse> {
        return this.send("get", endpoint, options);
    }

    protected async post(endpoint: string, options?: RequestOptions): Promise<APIResponse> {
        return this.send("post", endpoint, options);
    }

    protected async put(endpoint: string, options?: RequestOptions): Promise<APIResponse> {
        return this.send("put", endpoint, options);
    }

    protected async patch(endpoint: string, options?: RequestOptions): Promise<APIResponse> {
        return this.send("patch", endpoint, options);
    }

    protected async delete(endpoint: string, options?: RequestOptions): Promise<APIResponse> {
        return this.send("delete", endpoint, options);
    }

    // Response Parsing

    // eslint-disable-next-line @typescript-eslint/no-deprecated
    protected async parseWithSchema<S extends z.Schema>(
        response: APIResponse,
        schema: S
    ): Promise<ApiResponseTypes<z.infer<S>>> {
        const rawData: unknown = await response.json().catch(() => response.text());

        const result = schema.safeParse(rawData);

        // TODO: handle this in a better way, maybe logging the validation errors and test failure
        if (!result.success) {
            // Return raw data when schema validation fails (e.g., error responses)
            return {
                status: response.status(),
                ok: response.ok(),
                data: rawData as z.infer<S>,
                raw: response,
            };
        }

        return {
            status: response.status(),
            ok: response.ok(),
            data: result.data,
            raw: response,
        };
    }
}
