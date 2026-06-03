import axios, { AxiosError } from 'axios';
import type { ApiError, ApiResponse } from '@/types/api';
import { API_BASE_URL, AUTH_TOKEN_KEY } from '@/lib/constants';

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30_000,
});

// ---- Request interceptor: attach access token ----
client.interceptors.request.use((config) => {
  const token = localStorage.getItem(AUTH_TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ---- Response interceptor: unwrap data, handle errors ----
client.interceptors.response.use(
  (response) => {
    // If the API wraps everything in { data, message, success }, unwrap it.
    const body = response.data as ApiResponse;
    if (body && typeof body === 'object' && 'success' in body && 'data' in body) {
      return body.data;
    }
    return response.data;
  },
  (error: AxiosError<ApiError>) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(AUTH_TOKEN_KEY);
      // Redirect to login — avoid importing router here to prevent circular deps.
      window.location.href = '/login';
    }
    return Promise.reject(error);
  },
);

export default client;
