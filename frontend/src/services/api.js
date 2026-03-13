import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:9080';

const api = axios.create({
    baseURL: API_BASE,
    headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Handle 401 responses
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            if (window.location.pathname !== '/login') {
                window.location.href = '/login';
            }
        }
        return Promise.reject(error);
    }
);

export const authAPI = {
    register: (data) => api.post('/api/auth/register', data),
    login: (data) => api.post('/api/auth/login', data),
};

export const dashboardAPI = {
    getMetrics: () => api.get('/api/dashboard/metrics'),
};

export const predictAPI = {
    predict: (data) => api.post('/api/predict', data),
    extractSkills: (data) => api.post('/api/extract-skills', data),
};

export const jobsAPI = {
    getAll: () => api.get('/api/jobs'),
    create: (data) => api.post('/api/jobs', data),
};

export default api;
