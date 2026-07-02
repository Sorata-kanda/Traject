import api from "./api";

const careerService = {
    // Predict career based on inputs
    predict: async (inputs) => {
        const response = await api.post("/career/predict", inputs);
        return response.data;
    },

    // Get career prediction history
    getHistory: async () => {
        const response = await api.get("/career/history");
        return response.data;
    },
};

export default careerService;
