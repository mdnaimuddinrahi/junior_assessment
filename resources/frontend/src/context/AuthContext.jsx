
import { createContext, useContext, useState } from "react";
import * as authApi from "../api/authApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem("user");
        return saved ? JSON.parse(saved) : null;
    });

    const [token, setToken] = useState(
        () => localStorage.getItem("token")
    );

    const [loading, setLoading] = useState(false);

    const saveSession = (data) => {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        setToken(data.token);
        setUser(data.user);
    };

    const signIn = async (credentials) => {
        setLoading(true);

        try {
            const response = await authApi.login(credentials);
            saveSession(response.data);
        } finally {
            setLoading(false);
        }
    };

    const signUp = async (userData) => {
        setLoading(true);

        try {
            const response = await authApi.register(userData);
            saveSession(response.data);
        } finally {
            setLoading(false);
        }
    };

    const signOut = async () => {
        try {
            await authApi.logout();
        } finally {
            localStorage.removeItem("token");
            localStorage.removeItem("user");

            setToken(null);
            setUser(null);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                isAuthenticated: Boolean(token),
                signIn,
                signUp,
                signOut,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
