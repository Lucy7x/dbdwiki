import React, { useState, useRef, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './ProfileIcon.css';
import MenuIcon from '../../assets/icons/menu-icon.svg'; // Importa o ícone

const ProfileIcon: React.FC = () => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleMenu = () => setIsOpen(!isOpen);

  // Fecha o menu se clicar fora dele
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!user) return null;

  return (
    <div className="profile-container" ref={dropdownRef}>
      <div className="profile-icon" onClick={toggleMenu}>
        <img 
    src={user.profilePictureBase64 || `https://ui-avatars.com/api/?...`} 
          alt={user.displayName} 
          className="profile-image" 
        />
        <img src={MenuIcon} alt="Menu" className="hamburger-icon" />
      </div>

      {isOpen && (
        <div className="dropdown-menu">
          <NavLink to="/profile" className="dropdown-item">Meu Perfil</NavLink>
          <button onClick={logout} className="dropdown-item logout">Sair</button>
        </div>
      )}
    </div>
  );
};

export default ProfileIcon;