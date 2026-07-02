import api from "./api";

const assessmentService = {
    // Submit assessment answers
    submit: async (answers) => {
        const response = await api.post("/assessment", { answers });
        return response.data;
    },

    // Get assessment history
    getHistory: async () => {
        const response = await api.get("/assessment/history");
        return response.data;
    },
};

export default assessmentService;
