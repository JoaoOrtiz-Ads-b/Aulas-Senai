import React from 'react';
import { Tooth, InstagramLogo, FacebookLogo, YoutubeLogo, LinkedinLogo } from '@phosphor-icons/react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-top">
          
          <div className="footer-brand">
            <a href="#" className="footer-logo">
              <Tooth className="logo-icon" size={32} weight="duotone" />
              <span>DentalCare</span>
            </a>
            <p className="footer-desc">
              Clínica odontológica fundada em 2005, com o propósito de humanizar a odontologia. Cuidado premium e planejamento digital.
            </p>
            <div className="footer-social">
              <a href="#" className="social-link"><InstagramLogo size={24} /></a>
              <a href="#" className="social-link"><YoutubeLogo size={24} /></a>
              <a href="#" className="social-link"><FacebookLogo size={24} /></a>
              <a href="#" className="social-link"><LinkedinLogo size={24} /></a>
            </div>
          </div>

          <div className="footer-links-grid">
            <div className="footer-col">
              <h4 className="footer-col-title">Tratamentos</h4>
              <ul className="footer-list">
                <li><a href="#" className="footer-list-link">Lentes de Contato Dental</a></li>
                <li><a href="#" className="footer-list-link">Facetas de Porcelana</a></li>
                <li><a href="#" className="footer-list-link">Implante Dentário</a></li>
                <li><a href="#" className="footer-list-link">Invisalign</a></li>
              </ul>
            </div>
            
            <div className="footer-col">
              <h4 className="footer-col-title">Clínica 1</h4>
              <ul className="footer-list">
                <li className="footer-list-link">Av. Principal 123, Sala 400</li>
                <li className="footer-list-link">São Paulo, SP 10001</li>
                <li className="footer-list-link">(11) 5555-0198</li>
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">Clínica 2</h4>
              <ul className="footer-list">
                <li className="footer-list-link">Rua do Bem-Estar 456</li>
                <li className="footer-list-link">Campinas, SP 11201</li>
                <li className="footer-list-link">(19) 5555-0123</li>
              </ul>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Clínica DentalCare. Todos os direitos reservados.</p>
          <p>Desenvolvido com ❤️ e React</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
