import { apiRequest } from "./httpClient";
import { LoginRequest, LoginResponse } from "./types/auth";
import { ApiResponse } from "./types/common";
import { setAccessToken } from "./httpClient";


export async function login(
    payload: LoginRequest
): Promise<ApiResponse<LoginResponse>> {
    
    const response: ApiResponse<LoginResponse> = 
        await apiRequest<LoginResponse>("/auth/login", {
            method: "POST",
            body: payload
        });
    if(response.data?.accessToken) setAccessToken(response.data?.accessToken);
    return response;
}

export async function refreshToken(

): Promise<ApiResponse<LoginResponse>> {

    const response: ApiResponse<LoginResponse> =
        await apiRequest<LoginResponse>("/auth/refresh", {
            method: "POST",
        });
    if(response.data?.accessToken) setAccessToken(response.data?.accessToken);
    return response;
}