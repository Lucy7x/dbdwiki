import api from './api';
import type { CharacterBuild } from '../types/auth'; // <-- Importação adicionada

// --- Funções para Edição ---
export const updateDisplayName = async (newDisplayName: string) => {
  return await api.put('/Users/me/displayname', { nomeDeUsuario: newDisplayName });
};

export const updateBio = async (newBio: string) => {
  return await api.put('/Users/me/bio', { bio: newBio });
};

export const updatePassword = async (data: object) => {
  return await api.put('/Users/me/password', data);
};

// --- Função para Desativação ---
export const deactivateAccount = async () => {
  return await api.delete('/Users/me');
};

// --- Função para Comentários ---
export const postComment = async (username: string, text: string) => {
    return await api.post(`/Profiles/${username}/comment`, { text });
}

// --- Função para Upload ---
export const uploadProfilePicture = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await api.post('/Users/me/profile-picture', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

// --- Função para Favoritos ---
export const updateFavorites = async (favoriteKillers: CharacterBuild[], favoriteSurvivors: CharacterBuild[]) => {
  const data = { favoriteKillers, favoriteSurvivors };
  return await api.put('/Users/me/favorites', data);
};