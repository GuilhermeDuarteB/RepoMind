import { useEffect, useState, type ReactNode } from "react";
import { AuthContext } from "./AuthContext";
import {
  getCurrentUser,
  login as loginRequest,
  logout as logoutRequest,
} from "../services/authService";

import type { UserResponse, LoginRequest } from "../types/auth.types";

//definir componentes
interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<UserResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  //verifica se sessao estea iniciada quando app inicia

  useEffect(() => {
    let active = true;

    async function initializaAuth() {
      try {
        const currentUser = await getCurrentUser();

        if (active) {
          setUser(currentUser);
        }
      } catch {
        if (active) {
          setError("Não foi possível verificar sessão");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    initializaAuth();

    return () => {
      active = false;
    };
  }, []);

  //iniciar sessao e atualizar user
  async function login(request: LoginRequest): Promise<void> {
    const authenticatedUser = await loginRequest(request);

    setUser(authenticatedUser); //guardamos aqui o user
    setError("");
  }

  //terminar sessao
  async function logout(): Promise<void> {
    await logoutRequest();

    setUser(null); //tiramos o valor do user
    setError("");
  }

  //disponibilizar dados
  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        isAuthenticated: user !== null,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
