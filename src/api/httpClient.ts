import { ApiResponse } from "./types/common";

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";
let accessToken: string | null = null;

export function setAccessToken(token: string | null) {
    accessToken = token;
} 
function getAccessToken() {
    return accessToken;
}


// Obiekt z danymi do Request 
interface RequestOptions {
    method?: HttpMethod;    
    // accessToken?: string | null;
    body?: unknown;
    query?: Record<string, string | number | boolean | null | undefined>  //  do przekazywania parametrów 
}

// Uniwersalna metoda do budowania endpoint z parametrami
function buildURL(path: string, query?: RequestOptions["query"]) {
    const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL;

    const url = new URL(`${baseURL}${path}`);
    if (query) {
        Object.entries(query).forEach(([k,v]) => {
            if(v === null || v === undefined || v === "") return;
            url.searchParams.set(k, String(v));
        }); 
    }
    return url.toString();
}

// Uniwersalna metoda do odpytania backend 
export async function apiRequest<T> (
    path: string,
    options: RequestOptions = {}
): Promise<ApiResponse<T>> {
    // pobranie tokena 
    const token = getAccessToken();
    // Zbudowanie endpoint 
    const url = buildURL(path, options.query);

    // Funkcja fetch - zapyatnie do backend
    const response = await fetch(url, {
        method: options.method,
        headers: {
            "Content-Type": "application/json",
            ...(token ? {Authorization: `Bearer ${token}`} : {}),
        },
        body: options.body? JSON.stringify(options.body) : undefined,
        credentials: "include",         //  credentials - tam bedzie trzymany refresh_token
    });

    // jeśli status 401 i nie jest to "/auth/"
    if (response.status === 401 && !path.startsWith("/auth/")) {
        console.log("błąd 401");
    }

    const json = await response.json();

    return json as ApiResponse<T>;
}