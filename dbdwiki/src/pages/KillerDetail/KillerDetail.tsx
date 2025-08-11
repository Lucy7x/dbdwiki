import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDbdData } from '../../context/DbdDataContext';
import { getAddonsForKiller } from '../../services/dbdService';
import type { Killer, Perk, Addon } from '../../types/dbd';
import './KillerDetail.css';

const KillerDetail: React.FC = () => {
  const { killerName } = useParams<{ killerName: string }>();
  const { killers, allPerks, isLoading: isDbdDataLoading } = useDbdData();
  
  const [killer, setKiller] = useState<Killer | null>(null);
  const [addons, setAddons] = useState<Addon[]>([]);
  const [killerPerks, setKillerPerks] = useState<Perk[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isDbdDataLoading && killerName) {
      const findKiller = async () => {
        setIsLoading(true);
        const currentKiller = killers.find(k => k.killerName.toLowerCase().replace(/\s+/g, '-') === killerName.toLowerCase());
        
        if (currentKiller) {
          setKiller(currentKiller);
          const perks = allPerks.filter(p => p.characterName === currentKiller.killerName);
          setKillerPerks(perks);

          const killerAddons = await getAddonsForKiller(currentKiller.id);
          setAddons(killerAddons);
        }
        setIsLoading(false);
      };
      findKiller();
    }
  }, [killerName, killers, allPerks, isDbdDataLoading]);

  if (isLoading || isDbdDataLoading) {
    return <div className="loader-container"><div className="loader"></div></div>;
  }

  if (!killer) {
    return <div className="detail-page-container"><h2>Assassino não encontrado.</h2></div>;
  }

  return (
    <div className="detail-page-container killer-detail-page">
      <header className="detail-header">
        <img src={killer.iconURL} alt={killer.killerName} className="character-portrait" />
        <div className="header-info">
          <span className="character-real-name">{killer.name}</span>
          <h1 className="character-title">{killer.killerName}</h1>
          <div className="character-stats">
            <div className="stat">
              <strong>Dificuldade:</strong> <span>{killer.difficulty}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="detail-body">
        <section className="detail-section">
          <h2>Biografia</h2>
          {/* Usamos <pre> para preservar as quebras de linha da biografia */}
          <pre className="bio">{killer.bio}</pre>
        </section>

        <section className="detail-section">
          <h2>Poder: {killer.powerName}</h2>
          <div className="power-info">
            <img src={killer.powerIconURL} alt={killer.powerName} className="power-icon" />
            <p></p>
          </div>
        </section>

        <section className="detail-section">
          <h2>Perks Únicas</h2>
          <div className="perks-grid">
            {killerPerks.map(perk => (
              <div key={perk.id} className="perk-card">
                <img src={perk.iconURL} alt={perk.name} />
                <span>{perk.name}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="detail-section">
          <h2>Add-ons</h2>
          <div className="addons-grid">
            {addons.map(addon => (
              <div key={addon.id} className="addon-card" data-rarity={addon.rarity.toLowerCase()}>
                <img src={addon.iconURL} alt={addon.name} />
                <div className="addon-tooltip">
                  <strong>{addon.name}</strong>
                  <p dangerouslySetInnerHTML={{ __html: addon.description }}></p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default KillerDetail;