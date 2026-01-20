"use client"

import { LoginResponse, UserDTO } from "@/api/types/auth"
import React, { createContext, useState, useEffect, useMemo, useContext } from "react";
import { login as apiLogin, refreshToken as apiRefreshToken } from "@/api/authApi";
import { ApiResponse } from "@/api/types/common";

type AuthContextValue = {
    user: UserDTO | null;
    isLoading: boolean;

    login: (login: string, password: string) => Promise<ApiResponse<LoginResponse>>;
    refresh: () => Promise<ApiResponse<LoginResponse>>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<UserDTO | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    async function handleLogin(login: string, password: string) {
        const response = await apiLogin({login, password});
        if(response.status === "OK" && response.data?.user) {
            setUser(response.data.user);
        }
        return response;
    }

    async function handleRefresh() {
        const response = await apiRefreshToken();
        if(response.status === "OK" && response.data?.user) {
            setUser(response.data.user);
        }
        return response;
    }

    async function handleLogout() {
        console.log("Do obsłużenia  wylogowywanie");
    }

    useEffect(() => {
        (async () => {
            try {
                await handleRefresh();
            } catch {
                setUser(null);
            } finally {
                setIsLoading(false);
            }
        })();
    }, []);

    const value = useMemo(() => ({
        user, 
        isLoading,
        login: handleLogin,
        refresh: handleRefresh,
        logout: handleLogout
    }), [user, isLoading]);

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if(!ctx) throw new Error("useAuth() must be used inside <AuthProvider>");
    return ctx;
}