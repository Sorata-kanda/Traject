import api from "./api";

const authService = {
    // Register new user
    register: async (name, email, password) => {
        const response = await api.post("/auth/register", {
            name,
            email,
            password,
        });
        const { user, accessToken, refreshToken } = response.data.data;

        localStorage.setItem("accessToken", accessToken);
        localStorage.setItem("refreshToken", refreshToken);
        localStorage.setItem("user", JSON.stringify(user));

        return response.data;
    },

    // Login user
    login: async (email, password) => {
        const response = await api.post("/auth/login", { email, password });
        const { user, accessToken, refreshToken } = response.data.data;

        localStorage.setItem("accessToken", accessToken);
        localStorage.setItem("refreshToken", refreshToken);
        localStorage.setItem("user", JSON.stringify(user));

        return response.data;
    },

    // Logout user
    logout: async () => {
        try {
            await api.post("/auth/logout");
        } finally {
            localStorage.removeItem("accessToken");
            localStorage.removeItem("refreshToken");
            localStorage.removeItem("user");
        }
    },

    // Get current user from localStorage
    getCurrentUser: () => {
        const userStr = localStorage.getItem("user");
        return userStr ? JSON.parse(userStr) : null;
    },

    // Check if user is authenticated
    isAuthenticated: () => {
        return !!localStorage.getItem("accessToken");
    },
};

export default authService;
