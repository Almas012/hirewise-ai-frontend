const getAuthHeaders = () => {
    const token = localStorage.getItem("access_token");
    if (!token) {
        console.error("Access token not found. User might need to log in.");
        // In a real app, you might want to redirect to login here
        return {};
    }
    return {
        Authorization: `Bearer ${token}`,
    };
};

const API_BASE_URL = "http://127.0.0.1:8000/api/v1";

export const uploadResume = async (file, onProgress) => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(`${API_BASE_URL}/jobseeker/resume`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: formData,
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Failed to upload resume");
    }

    return response.json();
};

export const parseResume = async () => {
    const response = await fetch(`${API_BASE_URL}/jobseeker/resume/parse-ai`, {
        method: "POST",
        headers: {
            ...getAuthHeaders(),
            "Content-Type": "application/json",
        },
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Failed to parse resume");
    }

    return response.json();
};

export const submitProfile = async (profileData) => {
    const response = await fetch(`${API_BASE_URL}/jobseeker/resume/submit`, {
        method: "POST",
        headers: {
            ...getAuthHeaders(),
            "Content-Type": "application/json",
        },
        body: JSON.stringify(profileData),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Failed to submit profile");
    }

    return response.json();
};

export const getProfile = async () => {
    const response = await fetch(`${API_BASE_URL}/jobseeker/resume/sub`, {
        method: "GET",
        headers: getAuthHeaders(),
    });

    if (response.status === 404) return null;

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Failed to get profile");
    }

    return response.json();
};

export const updateProfile = async (profileData) => {
    const response = await fetch(`${API_BASE_URL}/jobseeker/profile`, {
        method: "PUT",
        headers: {
            ...getAuthHeaders(),
            "Content-Type": "application/json",
        },
        body: JSON.stringify(profileData),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Failed to update profile");
    }

    return response.json();
};

export const deleteProfile = async () => {
    const response = await fetch(`${API_BASE_URL}/jobseeker/profile`, {
        method: "DELETE",
        headers: getAuthHeaders(),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Failed to delete profile");
    }

    return true;
};