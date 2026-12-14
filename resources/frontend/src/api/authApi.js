
import api from "./axios";

export const login = async (credentials) => {
    const { data } = await api.post("/login", credentials);
    return data;
};

export const register = async (userData) => {
    const { data } = await api.post("/register", userData);
    return data;
};

export const logout = async () => {
    const { data } = await api.post("/logout");
    return data;
};
