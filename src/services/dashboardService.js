import api from "./api";

const dashboardService = {
    // Get dashboard data
    getDashboard: async () => {
        const response = await api.get("/dashboard");
        return response.data;
    },
};

export default dashboardService;
