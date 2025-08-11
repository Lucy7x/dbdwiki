import React from 'react';
import { Link } from 'react-router-dom';
import { useDbdData } from '../../context/DbdDataContext';
import './Survivors.css'; // Importa o novo CSS

const Survivors: React.FC = () => {
  const { survivors, isLoading } = useDbdData();

  if (isLoading) {
    return <div className="loader-container"><div className="loader"></div></div>;
  }

  return (
    <div className="survivors-page-container">
      <div className="page-header survivor-header">
        <h1>Sobreviventes</h1>
        <p>Indivíduos de diferentes épocas e realidades, unidos por um objetivo comum: escapar do julgamento da Entidade.</p>
      </div>
      <div className="survivors-grid">
        {survivors.map(survivor => (
          <Link to={`/survivor/${survivor.name.toLowerCase().replace(/\s+/g, '-')}`} key={survivor.id} className="survivor-card">
            <div className="survivor-card-image-wrapper">
              <img src={survivor.iconURL} alt={survivor.name} className="survivor-card-image" />
              <div className="survivor-card-overlay"></div>
            </div>
            <div className="survivor-card-info">
              <h3 className="survivor-card-name">{survivor.name}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Survivors;