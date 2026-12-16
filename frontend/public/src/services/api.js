import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_URL?.trim() || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export async function fetchPortfolioData() {
  const response = await api.get('/portfolio');
  return response.data;
}

export async function submitContactMessage(payload) {
  const response = await api.post('/contact', payload);
  return response.data;
}

export default api;
