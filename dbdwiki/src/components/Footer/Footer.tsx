import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <p>&copy; {new Date().getFullYear()} Dbd-Wiki.Api - Todos os direitos reservados.</p>
      <p>Desenvolvido para consumir a API de Dead by Daylight.</p>
    </footer>
  );
};

export default Footer;