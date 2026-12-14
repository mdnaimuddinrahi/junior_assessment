
import api from "./axios";

export const getCategories = async () => {
    const { data } = await api.get("/categories");
    return data.data;
};

export const getTasks = async (filters = {}) => {
    const { data } = await api.get("/tasks", {
        params: filters,
    });
    return data.data;
};

export const createTask = async (task) => {
    const { data } = await api.post("/tasks", task);
    return data.data;
};

export const updateTask = async (id, task) => {
    const { data } = await api.put(`/tasks/${id}`, task);
    return data.data;
};

export const deleteTask = async (id) => {
    const { data } = await api.delete(`/tasks/${id}`);
    return data;
};
