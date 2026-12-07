
import type {LoginRequest,RegisterRequest,UserResponse} from "../types/auth.types"

const BASE_URL = "/api/auth";

// Verifica se o pedido HTTP foi bem-sucedido.
// Caso contrário, transforma a resposta num erro.

async function ensureSuccess(response: Response) {
    if (response.ok) {
        return;
    }

    const data = await response.json().catch(() => null);

    if (Array.isArray(data)) {
        throw new Error(data.join("\n"));
    }

    throw new Error(
        data?.title ?? `Request failed (${response.status})`
    );
}



// Obtém o token CSRF necessário para realizar
// pedidos POST protegidos pelo backend.

async function getCsrfToken(): Promise<string> {
    const response = await fetch(`${BASE_URL}/csrf`, {
        credentials: "same-origin",
        cache: "no-store"
    });

    await ensureSuccess(response);

    const data = await response.json();

    return data.token;
}



// Envia pedidos POST à API, incluindo automaticamente
// os cookies e o token de proteção CSRF.

async function post(
    endpoint: string,
    body?: RegisterRequest | LoginRequest
): Promise<Response> {

    const token = await getCsrfToken();

    const response = await fetch(`${BASE_URL}/${endpoint}`, {
        method: "POST",
        credentials: "same-origin",

        headers: {
            "Content-Type": "application/json",
            "X-CSRF-TOKEN": token
        },

        body: body === undefined
            ? undefined
            : JSON.stringify(body)
    });

    await ensureSuccess(response);

    return response;
}



// Envia os dados do formulário de registo ao backend
// e devolve os dados da conta criada.

export async function register(
    request: RegisterRequest
): Promise<UserResponse> {

    const response = await post("register", request);

    return response.json();
}



// Envia as credenciais ao backend para iniciar sessão.

export async function login(
    request: LoginRequest
): Promise<UserResponse> {

    const response = await post("login", request);

    return response.json();
}



// Consulta os dados do utilizador autenticado.
// Devolve null quando não existe uma sessão válida.

export async function getCurrentUser():
    Promise<UserResponse | null> {

    const response = await fetch(`${BASE_URL}/me`, {
        credentials: "same-origin",
        cache: "no-store"
    });

    if (response.status === 401) {
        return null;
    }

    await ensureSuccess(response);

    return response.json();
}



// Envia um pedido ao backend para terminar
// a sessão atual do utilizador.

export async function logout(): Promise<void> {
    await post("logout");
}
