import React from 'react';
import { Link } from 'react-router-dom';
import { useDbdData } from '../../context/DbdDataContext';
import './Killers.css';

const Killers: React.FC = () => {
  const { killers, isLoading } = useDbdData();

  if (isLoading) {
    return <div className="loader-container"><div className="loader"></div></div>;
  }

  return (
    <div className="killers-page-container">
      <div className="page-header">
        <h1>Assassinos</h1>
        <p>Conheça as entidades a serviço do Nevoeiro. Cada um com seus próprios poderes e vantagens aterrorizantes.</p>
      </div>
      <div className="killers-grid">
        {killers.map(killer => (
          <Link to={`/killer/${killer.killerName.toLowerCase().replace(/\s+/g, '-')}`} key={killer.id} className="killer-card">
            <div className="killer-card-image-wrapper">
              <img src={killer.iconURL} alt={killer.killerName} className="killer-card-image" />
              <div className="killer-card-overlay"></div>
            </div>
            <div className="killer-card-info">
              <h3 className="killer-card-name">{killer.killerName}</h3>
              <span className="killer-card-real-name">{killer.name}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Killers;