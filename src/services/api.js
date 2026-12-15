import axios from 'axios';

const isLocalhost =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

const FINAL_API_URL = isLocalhost
  ? (import.meta.env.VITE_API_URL || 'http://localhost:5000/api')
  : 'https://be-capstone-pohwateshub.vercel.app/api';

export const API_BASE_URL = FINAL_API_URL.replace(/\/api\/?$/, '');

const api = axios.create({
  baseURL: FINAL_API_URL,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;