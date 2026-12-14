import { createContext } from "react";
import type { UserResponse, LoginRequest } from "../types/auth.types";

//define dados do contexto
export interface AuthContextType {
    user: UserResponse | null;
    loading: boolean;
    error: string;
    isAuthenticated: boolean;
    login: (request : LoginRequest) => Promise<void>; // void = nao ter valor de retorno
    logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined> (
    undefined
);