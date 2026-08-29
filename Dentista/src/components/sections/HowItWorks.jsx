import React from 'react';
import { CalendarBlank, Users, ClipboardText, FirstAidKit } from '@phosphor-icons/react';
import './HowItWorks.css';

const steps = [
  {
    id: '01',
    title: 'Marque sua Consulta',
    desc: 'Agende o horário que melhor funciona para você e sua família.',
    icon: CalendarBlank
  },
  {
    id: '02',
    title: 'Consulta e Exame',
    desc: 'Nossos especialistas avaliarão sua saúde bucal com todo o cuidado.',
    icon: Users
  },
  {
    id: '03',
    title: 'Plano de Tratamento Personalizado',
    desc: 'Receba um plano exclusivo, adaptado às suas necessidades específicas.',
    icon: ClipboardText
  },
  {
    id: '04',
    title: 'Acompanhamento Contínuo',
    desc: 'Suporte contínuo para garantir um sorriso saudável e duradouro.',
    icon: FirstAidKit
  }
];

const HowItWorks = () => {
  return (
    <section className="section how-it-works">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Como Funciona</span>
          <h2 className="section-title">O Caminho para <span>Seu Sorriso Perfeito</span></h2>
        </div>
        
        <div className="steps-container">
          {steps.map((step) => (
            <div key={step.id} className="step-item">
              <div className="step-icon-wrapper">
                <step.icon size={36} weight="duotone" />
                <div className="step-number">{step.id}</div>
              </div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
