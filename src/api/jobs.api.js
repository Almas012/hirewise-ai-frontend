import api from "./axios";

export const createJob = (data) => api.post("/jobs", data);

export const getMyJobs = () => api.get("/jobs/my");

export const getAllJobs = (params) => api.get("/jobs", { params });

export const getJobById = (id) => api.get(`/jobs/${id}`);

export const updateJob = (id, data) => api.put(`/jobs/${id}`, data);

export const deleteJob = (id) => api.delete(`/jobs/${id}`);

export const getJobApplicants = (jobId) => api.get(`/jobs/${jobId}/applications`);

export const applyToJob = (jobId) => api.post(`/jobs/${jobId}/apply`);

export const analyzeJobFit = (jobId) => api.post(`/api/v1/jobs/${jobId}/analyze-fit`); // Job Seeker
