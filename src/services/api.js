import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:8080/api', // Your Spring Boot API base URL
});

// This is a "request interceptor". It runs before every API call.
// It automatically adds the JWT token to the 'Authorization' header if it exists.
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// --- AUTH ENDPOINTS ---
export const register = (userData) => apiClient.post('/auth/register', userData);
export const login = (credentials) => apiClient.post('/auth/login', credentials);

// --- WATER INTAKE ENDPOINTS ---
export const addIntake = (intakeData) => apiClient.post('/water', intakeData);
export const getIntakes = (page = 0, size = 5) => apiClient.get(`/water?page=${page}&size=${size}`);
export const getIntakeById = (id) => apiClient.get(`/water/${id}`);
export const updateIntake = (id, intakeData) => apiClient.put(`/water/${id}`, intakeData);
export const deleteIntake = (id) => apiClient.delete(`/water/${id}`);
export const getDifference = (startDate, endDate) => apiClient.get(`/water/difference?startDate=${startDate}&endDate=${endDate}`);