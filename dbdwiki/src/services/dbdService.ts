import api from './api';
import type { Killer, Survivor, Perk, Addon } from '../types/dbd';

// --- Funções para Killers ---
export const getKillers = async (): Promise<Killer[]> => {
  const response = await api.get('/DbdWiki/killers');
  return response.data;
};

export const getPerksForKiller = async (killerName: string): Promise<Perk[]> => {
  const response = await api.get(`/DbdWiki/killers/perks/${killerName}`);
  return response.data;
};

// --- Funções para Survivors ---
export const getSurvivors = async (): Promise<Survivor[]> => {
  const response = await api.get('/DbdWiki/survivors');
  return response.data;
};

export const getPerksForSurvivor = async (survivorName: string): Promise<Perk[]> => {
  const response = await api.get(`/DbdWiki/survivors/perks/${survivorName}`);
  return response.data;
};

// --- Funções de Detalhes ---
export const getKillerByName = async (name: string): Promise<Killer | null> => {
  const allKillers = await getKillers();
  const killer = allKillers.find(k => k.killerName.toLowerCase().replace(/\s+/g, '-') === name.toLowerCase());
  return killer || null;
};

export const getAddonsForKiller = async (killerId: string): Promise<Addon[]> => {
  const response = await api.get(`/DbdWiki/killers/${killerId}/addons`);
  return response.data;
};