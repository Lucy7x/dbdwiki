import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDbdData } from '../../context/DbdDataContext';
import type { Survivor, Perk } from '../../types/dbd';
import './SurvivorDetail.css';

const SurvivorDetail: React.FC = () => {
  const { survivorName } = useParams<{ survivorName: string }>();
  const { survivors, allPerks, isLoading: isDbdDataLoading } = useDbdData();
  
  const [survivor, setSurvivor] = useState<Survivor | null>(null);
  const [survivorPerks, setSurvivorPerks] = useState<Perk[]>([]);

  useEffect(() => {
    if (!isDbdDataLoading && survivorName) {
      const currentSurvivor = survivors.find(s => s.name.toLowerCase().replace(/\s+/g, '-') === survivorName.toLowerCase());
      
      if (currentSurvivor) {
        setSurvivor(currentSurvivor);
        const perks = allPerks.filter(p => p.characterName === currentSurvivor.name);
        setSurvivorPerks(perks);
      }
    }
  }, [survivorName, survivors, allPerks, isDbdDataLoading]);

  if (isDbdDataLoading) {
    return <div className="loader-container"><div className="loader"></div></div>;
  }

  if (!survivor) {
    return <div className="detail-page-container"><h2>Sobrevivente não encontrado.</h2></div>;
  }

  return (
    <div className="detail-page-container survivor-detail-page">
      <header className="detail-header survivor-header-color">
        <img src={survivor.iconURL} alt={survivor.name} className="character-portrait" />
        <div className="header-info">
          <h1 className="character-title">{survivor.name}</h1>
          <div className="character-stats">
            <div className="stat">
              <strong>Função:</strong> <span>{survivor.role}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="detail-body">
        <div className="main-content">
          <section className="detail-section">
            <h2>Biografia</h2>
            <pre className="bio">{survivor.bio}</pre>
          </section>
        </div>
        <aside className="sidebar-content">
          <section className="detail-section">
            <h2>Perks Únicas</h2>
            <div className="perks-grid">
              {survivorPerks.map(perk => (
                <div key={perk.id} className="perk-card">
                  <img src={perk.iconURL} alt={perk.name} />
                  <span>{perk.name}</span>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};

export default SurvivorDetail;