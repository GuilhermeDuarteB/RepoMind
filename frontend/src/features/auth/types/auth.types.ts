
// Define os tipos de dados utilizados na autenticação,
// correspondentes aos DTOs existentes no backend.

export interface RegisterRequest {
    fullName: string;
    email: string;
    password: string;
}

export interface LoginRequest {
    email: string;
    password: string;
    rememberMe: boolean;
}

export interface UserResponse {
    id: string;
    fullName: string;
    email: string;
}
