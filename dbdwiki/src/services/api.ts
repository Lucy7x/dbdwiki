import axios from 'axios';

const api = axios.create({
  baseURL: 'https://localhost:7093/api',
});

// Adiciona um interceptor para injetar o token no header de cada requisição
api.interceptors.request.use(async (config) => {
  const token = localStorage.getItem('jwt_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default api;