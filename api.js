import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

API.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem('realityos_user') || 'null');
  if (user?.token) config.headers.Authorization = `Bearer ${user.token}`;
  return config;
});

export const login = (data) => API.post('/auth/login', data);
export const register = (data) => API.post('/auth/register', data);
export const getProfile = () => API.get('/auth/profile');
export const updateProfile = (data) => API.put('/auth/profile', data);
export const getAllUsers = () => API.get('/auth/users');
export const verifyUser = (id, data) => API.put(`/auth/users/${id}/verify`, data);
export const deleteUser = (id) => API.delete(`/auth/users/${id}`);

export const createDecision = (data) => API.post('/decisions', data);
export const getMyDecisions = () => API.get('/decisions/my');
export const getAllDecisions = () => API.get('/decisions/all');
export const updateDecision = (id, data) => API.put(`/decisions/${id}`, data);
