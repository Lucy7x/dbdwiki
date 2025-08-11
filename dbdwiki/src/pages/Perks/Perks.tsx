import React, { useState, useMemo } from 'react';
import { useDbdData } from '../../context/DbdDataContext';
import './Perks.css';

const Perks: React.FC = () => {
  const { allPerks, killers, survivors, isLoading } = useDbdData();
  const [filter, setFilter] = useState<'all' | 'killer' | 'survivor'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const killerNames = useMemo(() => new Set(killers.map(k => k.killerName)), [killers]);
  const survivorNames = useMemo(() => new Set(survivors.map(s => s.name)), [survivors]);

  const filteredPerks = useMemo(() => {
    return allPerks
      .filter(perk => {
        // Filtro por tipo (killer/survivor)
        if (filter === 'killer') {
          return killerNames.has(perk.characterName) || perk.characterName === 'General Killer';
        }
        if (filter === 'survivor') {
          return survivorNames.has(perk.characterName) || perk.characterName === 'General Survivor';
        }
        return true; // 'all'
      })
      .filter(perk => 
        // Filtro por pesquisa de texto
        perk.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
  }, [allPerks, filter, searchQuery, killerNames, survivorNames]);

  if (isLoading) {
    return <div className="loader-container"><div className="loader"></div></div>;
  }

  const getPerkType = (perkCharacterName: string) => {
    if (killerNames.has(perkCharacterName) || perkCharacterName === 'General Killer') {
      return 'killer';
    }
    return 'survivor';
  };

  return (
    <div className="perks-page-container">
      <div className="page-header perks-header">
        <h1>Vantagens (Perks)</h1>
        <p>As ferramentas que definem o seu estilo de jogo. Explore todas as perks disponíveis no reino da Entidade.</p>
      </div>
      
      <div className="perks-controls">
        <div className="filter-buttons">
          <button onClick={() => setFilter('all')} className={filter === 'all' ? 'active' : ''}>Todas</button>
          <button onClick={() => setFilter('killer')} className={filter === 'killer' ? 'active killer' : ''}>Assassino</button>
          <button onClick={() => setFilter('survivor')} className={filter === 'survivor' ? 'active survivor' : ''}>Sobrevivente</button>
        </div>
        <input 
          type="text" 
          placeholder="Pesquisar perk..." 
          className="perk-search-bar"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="perks-gallery-grid">
        {filteredPerks.map(perk => (
          <div key={perk.id} className="perk-gallery-card" data-perk-type={getPerkType(perk.characterName)}>
            <img src={perk.iconURL} alt={perk.name} />
            <div className="perk-gallery-tooltip">
              <strong>{perk.name}</strong>
              <span>{perk.characterName}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Perks;