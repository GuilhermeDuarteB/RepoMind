
import { apiRequest, ApiError } from "../../../lib/apiClient";

import type {
    LoginRequest,
    RegisterRequest,
    UserResponse
} from "../types/auth.types";

// envia os dados para criar uma conta
export async function register(
    request: RegisterRequest
): Promise<UserResponse> {
    return apiRequest<UserResponse>("/api/auth/register", {
        method: "POST",
        body: request,
        requireAuth: false
    });
}

// envia as credenciais para iniciar sessão
export async function login(
    request: LoginRequest
): Promise<UserResponse> {
    return apiRequest<UserResponse>("/api/auth/login", {
        method: "POST",
        body: request,
        requireAuth: false
    });
}

// consulta o utilizador associado à sessão atual
export async function getCurrentUser(): Promise<UserResponse | null> {
    try {
        return await apiRequest<UserResponse>("/api/auth/me", {
            requireAuth: false
        });
    } catch (error) {
        if (error instanceof ApiError && error.status === 401) {
            return null;
        }

        throw error;
    }
}

// termina a sessão do utilizador
export async function logout(): Promise<void> {
    await apiRequest<void>("/api/auth/logout", {
        method: "POST"
    });
}
