import axios from 'axios';

// Create a custom Axios instance
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api', // Default to localhost if env var is not set
    headers: {
        'Content-Type': 'application/json',
    },
});

import { useAuthStore } from '../store/useAuthStore';

// Request Interceptor
api.interceptors.request.use(
    (config) => {
        const token = useAuthStore.getState().token;
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response Interceptor
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        // Global error handling (e.g., 401 Unauthorized)
        if (error.response && error.response.status === 401) {
            // TODO: Handle logout or token refresh
            console.warn('Unauthorized access - redirecting to login...');
        }
        return Promise.reject(error);
    }
);

export default api;
