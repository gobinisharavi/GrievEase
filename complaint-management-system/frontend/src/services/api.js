import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Auth
export const registerUser = (data) => api.post('/auth/register', data);
export const loginUser = (data) => api.post('/auth/login', data);

// Complaints
export const raiseComplaint = (data) => api.post('/complaints', data);
export const getAllComplaints = () => api.get('/complaints');
export const getComplaintsByUser = (userId) => api.get(`/complaints/user/${userId}`);
export const updateComplaintStatus = (id, status) =>
  api.put(`/complaints/${id}/status`, { status });
export const deleteComplaint = (id) => api.delete(`/complaints/${id}`);
export const getDashboardStats = () => api.get('/complaints/dashboard');

export default api;
