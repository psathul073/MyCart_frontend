import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_API_URL,
    headers: { "Content-Type": "application/json" },
    withCredentials: true, // Allow cookies & sessions to be sent.
});

export const register = async (formData) => {
    try {
        const { data } = await API.post("/api/auth/register", formData);
        return data;
    } catch (error) {
        console.error("Register API Error:", error);
        return error.response.data || "Registration failed"
    }
};

export const login = async (formData) => {
    try {
        const { data } = await API.post("/api/auth/login", formData);
        return data;
    } catch (error) {
        console.error("Login API Error:", error);
        return error.response.data || "Login failed"
    }
};

export const forgotPassword = async (formData) => {
    try {
        const { data } = await API.post("/api/auth/forgot-pwd", JSON.stringify(formData));
        return data;

    } catch (error) {
        console.error("Forgot password error:", error);
        return error.response.data || "Forgot failed"
    }
};

export const resetPassword = async (formData) => {
    try {
        const { data } = await API.post("/api/auth/reset-pwd", JSON.stringify(formData));
        return  data;

    } catch (error) {
        console.error("Reset password error:", error);
        return error.response.data || "Reset failed"
    }
};


export const logout = async () => {
    try {
        const { data } = await API.post("/api/auth/logout", {});
        return data;
    } catch (error) {
        console.error("Logout API Error:", error);
        return error.response.data || "Logout failed"
    }
}