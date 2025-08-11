// Este ficheiro define os tipos de dados que vêm da API DbdWiki

export interface Killer {
  id: string;
  killerName: string;
  name: string; // Nome real
  bio: string;
  difficulty: string;
  powerName: string;
  powerIconURL: string;
  iconURL: string;
}

export interface Survivor {
  id: string;
  name: string;
  bio: string;
  iconURL: string;
  role: string;
}

export interface Perk {
  id: string;
  name: string;
  iconURL: string;
  characterName: string;
  content: string; // <-- Adicionado (contém a descrição HTML)
}

export interface Addon {
  id: string;
  name: string;
  description: string;
  iconURL: string;
  rarity: string;
}