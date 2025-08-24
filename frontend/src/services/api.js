import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const userAPI = {
  register: (userData) => api.post('/users/register', userData),
  getByEmail: (email) => api.get(`/users/email/${email}`),
  getAll: () => api.get('/users'),
  getById: (id) => api.get(`/users/${id}`),
  blockUser: (id) => api.put(`/users/${id}/block`),
  unblockUser: (id) => api.put(`/users/${id}/unblock`),
  updateUser: (id, userData) => api.put(`/users/${id}`, userData),
  deleteUser: (id) => api.delete(`/users/${id}`),
};

export const jobAPI = {
  createJob: (jobData) => api.post('/jobs', jobData),
  getAllJobs: () => api.get('/jobs'),
  getJobById: (id) => api.get(`/jobs/${id}`),
  getJobsByRecruiter: (recruiterId) => api.get(`/jobs/recruiter/${recruiterId}`),
  deleteJob: (id) => api.delete(`/jobs/${id}`),
};

export const applicationAPI = {
  applyForJob: (applicationData) => api.post('/applications', applicationData),
  getApplicationsByStudent: (studentId) => api.get(`/applications/student/${studentId}`),
  getApplicationsByJob: (jobId) => api.get(`/applications/job/${jobId}`),
  updateStatus: (id, status) => api.put(`/applications/${id}/status?status=${status}`),
};

export default api;