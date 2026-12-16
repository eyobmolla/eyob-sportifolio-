import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_URL?.trim() || 'http://localhost:5000/api';

export const TOKEN_STORAGE_KEY = 'eyob_admin_token';
export const PERSIST_TOKEN_KEY = 'eyob_admin_token_persist';

let memoryToken = null;

export function getStoredToken() {
  return memoryToken;
}

export function setStoredToken(token) {
  memoryToken = token;
}

export function clearStoredToken() {
  memoryToken = null;
  sessionStorage.removeItem(TOKEN_STORAGE_KEY);
  localStorage.removeItem(PERSIST_TOKEN_KEY);
  localStorage.removeItem(TOKEN_STORAGE_KEY);
}

let onUnauthorizedCallback = null;

export function setUnauthorizedHandler(callback) {
  onUnauthorizedCallback = callback;
}

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = getStoredToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401 && onUnauthorizedCallback) {
      onUnauthorizedCallback();
    }
    return Promise.reject(error);
  }
);

export function extractErrorMessage(error, fallback = 'Request failed. Please try again.') {
  if (error?.response?.data?.message) return error.response.data.message;
  if (error?.code === 'ERR_NETWORK') {
    return 'Cannot reach the backend server. Please verify the API is running.';
  }
  return fallback;
}

export async function uploadImage(file, folder = 'eyob_portfolio/projects') {
  const formData = new FormData();
  formData.append('image', file);
  formData.append('folder', folder);
  const { data } = await api.post('/upload/image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
}

export default api;
