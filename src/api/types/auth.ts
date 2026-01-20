export interface LoginRequest {
    login: string;
    password: string;
}

export interface LoginResponse {
    accessToken: string;
    user: UserDTO;
}

export interface UserAccessPermissionDTO {
    resource: string;
    path: string;
    permissions: string[];
}

export interface UserDTO {
    userid: number; 
    login: string;
    nam1: string;
    nam2: string;
    access: UserAccessPermissionDTO[];
}