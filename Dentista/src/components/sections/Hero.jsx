import React from 'react';
import { ArrowRight, Star } from '@phosphor-icons/react';
import Button from '../ui/Button';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="container hero-container">
        
        <div className="hero-content">
          <h1 className="hero-title">
            Cuidado Odontológico<br/>
            <span>para Toda a Família</span>
          </h1>
          <p className="hero-description">
            Soluções permanentes e com aparência natural para repor dentes ausentes e restaurar sorrisos saudáveis e confiantes.
          </p>
          <Button variant="primary" size="lg" icon={<ArrowRight weight="bold" />}>
            Marque uma Consulta
          </Button>
        </div>

        <div className="hero-visual">
          <div className="hero-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80" 
              alt="Paciente sorrindo recebendo tratamento odontológico" 
              className="hero-image"
            />
          </div>
          
          <div className="hero-floating-card">
            <p>Restauração do crescimento natural e saudável dos dentes com confiança.</p>
            <div className="rating">
              <Star weight="fill" className="rating-icon" />
              <span>4.9 (Avaliações)</span>
            </div>
          </div>

          <div className="hero-tags">
            <span className="hero-tag">Check-up Odontológico</span>
            <span className="hero-tag">Limpeza Dental</span>
            <span className="hero-tag">Restauração</span>
            <span className="hero-tag">Tratamento de Gengiva</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
