import React from 'react';
import { Tooth } from '@phosphor-icons/react';
import Button from '../ui/Button';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container header-container">
        
        <a href="#" className="header-logo">
          <Tooth className="logo-icon" size={32} weight="duotone" />
          <span>DentalCare</span>
        </a>

        <nav className="header-nav">
          <ul className="header-nav-list">
            <li><a href="#home" className="header-nav-link active">Início</a></li>
            <li><a href="#services" className="header-nav-link">Serviços</a></li>
            <li><a href="#about" className="header-nav-link">Sobre Nós</a></li>
            <li><a href="#testimonials" className="header-nav-link">Depoimentos</a></li>
            <li><a href="#contact" className="header-nav-link">Contato</a></li>
          </ul>
        </nav>

        <div className="header-actions">
          <Button variant="secondary" size="md">
            Agende uma Consulta
          </Button>
        </div>

      </div>
    </header>
  );
};

export default Header;
