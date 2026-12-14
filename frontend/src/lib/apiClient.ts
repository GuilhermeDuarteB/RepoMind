
type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

// define as opções disponíveis para cada pedido
type RequestOptions = {
    method?: HttpMethod;
    body?: unknown;
    requireAuth?: boolean;
    signal?: AbortSignal;
};

// representa um erro devolvido pela api
export class ApiError extends Error {
    public readonly status: number;

    constructor(message: string, status: number) {
        super(message);
        this.name = "ApiError";
        this.status = status;
    }
}

// transforma os erros do backend em mensagens legíveis
async function ensureSuccess(response: Response): Promise<void> {
    if (response.ok) {
        return;
    }

    const data = await response.json().catch(() => null);

    let message = data?.title ?? `Erro no pedido (${response.status})`;

    if (Array.isArray(data)) {
        message = data.join("\n");
    } else if (data?.errors) {
        message = Object.values(data.errors).flat().join("\n");
    }

    throw new ApiError(message, response.status);
}

// obtém o token necessário para os pedidos de escrita
async function getCsrfToken(signal?: AbortSignal): Promise<string> {
    const response = await fetch("/api/auth/csrf", {
        credentials: "same-origin",
        cache: "no-store",
        signal
    });

    await ensureSuccess(response);

    const data = await response.json();

    return data.token;
}

// centraliza os pedidos realizados à api
export async function apiRequest<T>(
    endpoint: string,
    options: RequestOptions = {}
): Promise<T> {
    const method = options.method ?? "GET";
    const requireAuth = options.requireAuth ?? true;

    const headers: Record<string, string> = {
        Accept: "application/json"
    };

    // inclui o tipo de conteúdo quando existem dados para enviar
    if (options.body !== undefined) {
        headers["Content-Type"] = "application/json";
    }

    // protege os pedidos que alteram dados
    if (method !== "GET") {
        headers["X-CSRF-TOKEN"] = await getCsrfToken(options.signal);
    }

    const response = await fetch(endpoint, {
        method,
        credentials: "same-origin",
        cache: "no-store",
        headers,
        signal: options.signal,
        body: options.body === undefined
            ? undefined
            : JSON.stringify(options.body)
    });

    // redireciona para o login quando uma sessão protegida expira
    if (response.status === 401 && requireAuth) {
        window.location.replace("/login");

        throw new ApiError("A sessão terminou.", 401);
    }

    await ensureSuccess(response);

    // trata respostas que não possuem conteúdo
    if (response.status === 204) {
        return undefined as T;
    }

    return response.json();
}
