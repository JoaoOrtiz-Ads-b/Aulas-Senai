import React from 'react';
import { Sparkle, Tooth, Stethoscope, Syringe, ArrowUpRight } from '@phosphor-icons/react';
import './Services.css';

const services = [
  {
    id: 1,
    title: 'Clareamento Dental',
    desc: 'Tratamento estético para realçar a brancura dos dentes.',
    icon: Sparkle,
    bgColor: 'rgba(107, 142, 120, 0.1)', // Sage green tint
    iconColor: '#6B8E78'
  },
  {
    id: 2,
    title: 'Implante Dentário',
    desc: 'Colocação cirúrgica de raízes dentárias artificiais.',
    icon: Tooth,
    bgColor: 'rgba(217, 122, 98, 0.1)', // Terracotta tint
    iconColor: '#D97A62'
  },
  {
    id: 3,
    title: 'Ortodontia',
    desc: 'Procedimentos restauradores para reparar e alinhar os dentes.',
    icon: Stethoscope,
    bgColor: 'rgba(13, 59, 76, 0.05)', // Slate Navy tint
    iconColor: '#0D3B4C'
  },
  {
    id: 4,
    title: 'Cirurgia Oral',
    desc: 'Opções de restauração para dentes danificados ou ausentes.',
    icon: Syringe,
    bgColor: 'rgba(230, 106, 83, 0.1)', // Accent tint
    iconColor: '#E66A53'
  }
];

const Services = () => {
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Serviços Odontológicos Confiáveis para<br/><span>Toda a Família</span></h2>
        </div>
        
        <div className="services-grid">
          {services.map((service) => (
            <a href="#" key={service.id} className="service-card" style={{ backgroundColor: service.bgColor }}>
              <div className="service-icon" style={{ color: service.iconColor }}>
                <service.icon size={32} weight="duotone" />
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.desc}</p>
              <div className="service-arrow">
                <ArrowUpRight size={20} weight="bold" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
