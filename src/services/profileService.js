import api from "./api";

const profileService = {
    // Get user profile
    get: async () => {
        const response = await api.get("/profile");
        return response.data;
    },

    // Update user profile
    update: async (profileData) => {
        const response = await api.put("/profile", profileData);
        return response.data;
    },

    // Upload resume
    uploadResume: async (file) => {
        const formData = new FormData();
        formData.append("resume", file);

        const response = await api.post("/profile/resume", formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });
        return response.data;
    },
};

export default profileService;
