import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import ProfileIcon from '../ProfileIcon/ProfileIcon'; // Importe o novo componente
import './Header.css';

const Header: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <header className="site-header">
      <div className="header-content">
        <div className="logo">
          <NavLink to="/">
            DBD-WIKI<span className="logo-accent">.</span>API
          </NavLink>
        </div>
        <nav className="main-nav">
          <ul>
            <li><NavLink to="/">INÍCIO</NavLink></li>
            <li><NavLink to="/killers">KILLERS</NavLink></li>
            <li><NavLink to="/survivors">SURVIVORS</NavLink></li>
            <li><NavLink to="/perks">PERKS</NavLink></li>
          </ul>
        </nav>
        <div className="user-actions">
          {/* Mostra um loader enquanto verifica a autenticação inicial */}
          {isLoading ? (
            <div className="loader"></div>
          ) : isAuthenticated ? (
            <ProfileIcon />
          ) : (
            <>
              <NavLink to="/login" className="action-button secondary">LOGIN</NavLink>
              <NavLink to="/register" className="action-button primary">REGISTRO</NavLink>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;