import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getKillers, getSurvivors, getPerksForKiller, getPerksForSurvivor } from '../../services/dbdService';
import { updateFavorites } from '../../services/userService';
import Modal from '../Modal/Modal';
import type { Killer, Survivor, Perk } from '../../types/dbd';
import type { CharacterBuild } from '../../types/auth';
import './EditFavoritesModal.css';

interface EditFavoritesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const EditFavoritesModal: React.FC<EditFavoritesModalProps> = ({ isOpen, onClose }) => {
  const { user, updateUser } = useAuth();
  
  const [killers, setKillers] = useState<Killer[]>([]);
  const [survivors, setSurvivors] = useState<Survivor[]>([]);
  const [allKillerPerks, setAllKillerPerks] = useState<Perk[]>([]);
  const [allSurvivorPerks, setAllSurvivorPerks] = useState<Perk[]>([]);
  
  const [favoriteKillers, setFavoriteKillers] = useState<CharacterBuild[]>([]);
  const [favoriteSurvivors, setFavoriteSurvivors] = useState<CharacterBuild[]>([]);
  
  const [activeTab, setActiveTab] = useState<'killer' | 'survivor'>('killer');
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterBuild | null>(null);
  const [perkSearch, setPerkSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setIsLoading(true);
      const loadData = async () => {
        try {
          const [killersData, survivorsData] = await Promise.all([getKillers(), getSurvivors()]);
          setKillers(killersData);
          setSurvivors(survivorsData);

          const killerPerksPromises = killersData.map(k => getPerksForKiller(k.killerName));
          const survivorPerksPromises = survivorsData.map(s => getPerksForSurvivor(s.name));
          
          const allKillerPerksArrays = await Promise.all(killerPerksPromises);
          const allSurvivorPerksArrays = await Promise.all(survivorPerksPromises);

          const uniqueKillerPerks = Array.from(new Map(allKillerPerksArrays.flat().map(p => [p.name, p])).values());
          const uniqueSurvivorPerks = Array.from(new Map(allSurvivorPerksArrays.flat().map(p => [p.name, p])).values());

          setAllKillerPerks(uniqueKillerPerks.sort((a, b) => a.name.localeCompare(b.name)));
          setAllSurvivorPerks(uniqueSurvivorPerks.sort((a, b) => a.name.localeCompare(b.name)));
          
          const userFavKillers = user?.favoriteKillers ? JSON.parse(JSON.stringify(user.favoriteKillers)) : [];
          const userFavSurvivors = user?.favoriteSurvivors ? JSON.parse(JSON.stringify(user.favoriteSurvivors)) : [];
          setFavoriteKillers(userFavKillers);
          setFavoriteSurvivors(userFavSurvivors);

          if (activeTab === 'killer' && userFavKillers.length > 0) {
            setSelectedCharacter(userFavKillers[0]);
          } else if (activeTab === 'survivor' && userFavSurvivors.length > 0) {
            setSelectedCharacter(userFavSurvivors[0]);
          } else {
            setSelectedCharacter(null);
          }

        } catch (error) {
          console.error("Erro ao carregar dados do jogo", error);
        } finally {
          setIsLoading(false);
        }
      };
      loadData();
    }
  }, [isOpen, user]);

  const handleTabChange = (tab: 'killer' | 'survivor') => {
    setActiveTab(tab);
    const favorites = tab === 'killer' ? favoriteKillers : favoriteSurvivors;
    setSelectedCharacter(favorites.length > 0 ? favorites[0] : null);
    setPerkSearch('');
  };

  const handlePerkClick = useCallback((perkName: string) => {
    if (!selectedCharacter) return;

    const currentBuild = (activeTab === 'killer' ? favoriteKillers : favoriteSurvivors).find(b => b.characterName === selectedCharacter.characterName);
    if (!currentBuild) return;

    let newPerks;
    if (currentBuild.perks.includes(perkName)) {
      newPerks = currentBuild.perks.filter(p => p !== perkName); // Remove a perk
    } else if (currentBuild.perks.length < 4) {
      newPerks = [...currentBuild.perks, perkName]; // Adiciona a perk
    } else {
      return; // Limite de 4 perks atingido
    }
    
    const setFavorites = activeTab === 'killer' ? setFavoriteKillers : setFavoriteSurvivors;
    const updatedFavorites = (activeTab === 'killer' ? favoriteKillers : favoriteSurvivors).map(b => 
        b.characterName === selectedCharacter.characterName ? { ...b, perks: newPerks } : b
    );
    setFavorites(updatedFavorites);
    setSelectedCharacter(prev => prev ? { ...prev, perks: newPerks } : null);
  }, [selectedCharacter, activeTab, favoriteKillers, favoriteSurvivors]);

  const handleRemoveFavorite = (characterName: string) => {
    const setFavorites = activeTab === 'killer' ? setFavoriteKillers : setFavoriteSurvivors;
    const newFavorites = (activeTab === 'killer' ? favoriteKillers : favoriteSurvivors).filter(f => f.characterName !== characterName);
    setFavorites(newFavorites);

    if (selectedCharacter?.characterName === characterName) {
        setSelectedCharacter(newFavorites.length > 0 ? newFavorites[0] : null);
    }
  };

  const handleSave = async () => {
    try {
      await updateFavorites(favoriteKillers, favoriteSurvivors);
      updateUser({ favoriteKillers, favoriteSurvivors });
      onClose();
    } catch (error) {
      console.error("Erro ao salvar favoritos", error);
      alert("Não foi possível salvar os favoritos.");
    }
  };
  
  const currentFavorites = activeTab === 'killer' ? favoriteKillers : favoriteSurvivors;
  const allCharacters = activeTab === 'killer' ? killers : survivors;
  const allPerks = activeTab === 'killer' ? allKillerPerks : allSurvivorPerks;
  
  const filteredPerks = useMemo(() => {
    return allPerks.filter(perk => perk.name.toLowerCase().includes(perkSearch.toLowerCase()));
  }, [allPerks, perkSearch]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Editar Builds Favoritas" size="large">
      <div className="favorites-container">
        <div className="tabs">
          <button onClick={() => handleTabChange('killer')} className={`tab-button ${activeTab === 'killer' ? 'active' : ''}`}>Assassinos</button>
          <button onClick={() => handleTabChange('survivor')} className={`tab-button ${activeTab === 'survivor' ? 'active survivor' : ''}`}>Sobreviventes</button>
        </div>

        {isLoading ? (<div className="loader-container"><div className="loader"></div></div>) : (
          <div className="editor-body">
            <div className="favorites-list-column">
              <div className="favorites-list">
                {currentFavorites.map(build => (
                  <div key={build.characterName} className={`favorite-item ${selectedCharacter?.characterName === build.characterName ? 'active' : ''} ${activeTab === 'survivor' && selectedCharacter?.characterName === build.characterName ? 'survivor' : ''}`} onClick={() => setSelectedCharacter(build)}>
                    <img src={activeTab === 'killer' ? killers.find(k=>k.killerName === build.characterName)?.iconURL : survivors.find(s=>s.name === build.characterName)?.iconURL} alt={build.characterName}/>
                    <span>{build.characterName}</span>
                    <button className="remove-button" onClick={(e) => { e.stopPropagation(); handleRemoveFavorite(build.characterName); }}>&times;</button>
                  </div>
                ))}
              </div>
              <select className="add-character-select" value="" onChange={(e) => { const newChar = {characterName: e.target.value, perks: []}; if(activeTab === 'killer') { setFavoriteKillers([...favoriteKillers, newChar]); setSelectedCharacter(newChar); } else { setFavoriteSurvivors([...favoriteSurvivors, newChar]); setSelectedCharacter(newChar); }}}>
                <option value="" disabled>+ Adicionar Favorito</option>
                {allCharacters.filter(char => !currentFavorites.some(fav => fav.characterName === (activeTab === 'killer' ? (char as Killer).killerName : (char as Survivor).name))).map(char => (
                  <option key={char.id} value={activeTab === 'killer' ? (char as Killer).killerName : (char as Survivor).name}>
                    {activeTab === 'killer' ? (char as Killer).killerName : (char as Survivor).name}
                  </option>
                ))}
              </select>
            </div>

            <div className="perk-editor-column">
              {selectedCharacter ? (
                <>
                  <div className="equipped-perks-section">
                    <h3>Perks Equipadas</h3>
                    <div className="equipped-perks-slots">
                      {Array.from({ length: 4 }).map((_, i) => {
                        const perkName = selectedCharacter.perks[i];
                        const perk = perkName ? allPerks.find(p => p.name === perkName) : null;
                        return (
                          <div key={i} className="perk-slot" onClick={() => perk && handlePerkClick(perk.name)}>
                            {perk && <img src={perk.iconURL} alt={perk.name} title={perk.name} />}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <div className="perk-library-section">
                    <div className="library-header">
                      <h3>Biblioteca de Perks</h3>
                      <input type="text" placeholder="Pesquisar perks..." className="perk-search" value={perkSearch} onChange={(e) => setPerkSearch(e.target.value)} />
                    </div>
                    <div className="library-grid">
                      {filteredPerks.map(perk => (
                        <img key={perk.id} src={perk.iconURL} alt={perk.name} title={perk.name}
                          className={`perk-icon ${selectedCharacter.perks.includes(perk.name) ? 'selected' : ''} ${activeTab === 'survivor' ? 'survivor' : ''}`}
                          onClick={() => handlePerkClick(perk.name)}
                        />
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <div className="empty-state">
                  <p>Selecione um favorito da lista para editar as suas perks, ou adicione um novo.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      <div className="modal-actions">
        <button className="modal-button secondary" onClick={onClose}>Cancelar</button>
        <button className="modal-button primary" onClick={handleSave}>Salvar Alterações</button>
      </div>
    </Modal>
  );
};

export default EditFavoritesModal;