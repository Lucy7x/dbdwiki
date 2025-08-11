import React, { createContext, useState, useContext, useEffect } from 'react';
import type { ReactNode } from 'react'; // Corrigido: importação de tipo
import { getKillers, getSurvivors, getPerksForKiller, getPerksForSurvivor } from '../services/dbdService';
import type { Killer, Survivor, Perk } from '../types/dbd';

interface DbdDataContextType {
  killers: Killer[];
  survivors: Survivor[];
  allPerks: Perk[];
  isLoading: boolean;
}

const DbdDataContext = createContext<DbdDataContextType | undefined>(undefined);

export const DbdDataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [killers, setKillers] = useState<Killer[]>([]);
  const [survivors, setSurvivors] = useState<Survivor[]>([]);
  const [allPerks, setAllPerks] = useState<Perk[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadGameData = async () => {
      try {
        const [killersData, survivorsData] = await Promise.all([getKillers(), getSurvivors()]);
        setKillers(killersData);
        setSurvivors(survivorsData);

        const killerPerksPromises = killersData.map(k => getPerksForKiller(k.killerName));
        const survivorPerksPromises = survivorsData.map(s => getPerksForSurvivor(s.name));
        
        const allKillerPerksArrays = await Promise.all(killerPerksPromises);
        const allSurvivorPerksArrays = await Promise.all(survivorPerksPromises);

        const uniquePerks = Array.from(new Map([...allKillerPerksArrays.flat(), ...allSurvivorPerksArrays.flat()].map(p => [p.name, p])).values());
        setAllPerks(uniquePerks);

      } catch (error) {
        console.error("Erro ao carregar os dados do jogo:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadGameData();
  }, []);

  return (
    <DbdDataContext.Provider value={{ killers, survivors, allPerks, isLoading }}>
      {children}
    </DbdDataContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useDbdData = () => {
  const context = useContext(DbdDataContext);
  if (context === undefined) {
    throw new Error('useDbdData must be used within a DbdDataProvider');
  }
  return context;
};