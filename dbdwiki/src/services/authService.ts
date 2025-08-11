import api from './api';
// A correção é adicionar a palavra "type" aqui:
import type { RegisterUserDto, LoginDto } from '../types/auth';

// Função para registrar um usuário
export const registerUser = async (userData: RegisterUserDto) => {
  // A rota é /Users/register, que combinada com a baseURL fica /api/Users/register
  const response = await api.post('/Users/register', userData);
  return response.data;
};

// Função para logar um usuário
export const loginUser = async (credentials: LoginDto) => {
    const response = await api.post('/Users/login', credentials);
    return response.data; // A resposta deve conter o token: { token: "..." }
};
// Adicione esta função ao final do arquivo
export const getMyProfile = async () => {
  const response = await api.get('/Users/me'); // Rota protegida que busca o usuário
  return response.data;
};