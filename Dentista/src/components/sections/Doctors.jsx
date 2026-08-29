import React from 'react';
import { ArrowRight } from '@phosphor-icons/react';
import Button from '../ui/Button';
import './Doctors.css';

const doctors = [
  {
    id: 1,
    name: 'Dr. James Carter, MD',
    specialty: 'Medicina da Família',
    exp: 'Mais de 15 anos de experiência',
    desc: 'Dedicado à construção de relacionamentos duradouros com pacientes e famílias.',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 2,
    name: 'Dra. Sophia Patel, MD',
    specialty: 'Odontopediatria',
    exp: 'Mais de 12 anos de experiência',
    desc: 'Apaixonada pela saúde das crianças e inícios saudáveis.',
    image: 'https://images.unsplash.com/photo-1594824436998-d50d6ff71f62?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 3,
    name: 'Dra. Laura Mitchell, MD',
    specialty: 'Saúde da Mulher',
    exp: 'Mais de 14 anos de experiência',
    desc: 'Apoiando mulheres em todas as fases da vida com um cuidado compreensivo.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 4,
    name: 'Dr. Michael Lee, DO',
    specialty: 'Odontologia Clínica',
    exp: 'Mais de 10 anos de experiência',
    desc: 'Focado em prevenção, bem-estar e controle de cuidados.',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80'
  }
];

const Doctors = () => {
  return (
    <section className="section doctors" id="about">
      <div className="container">
        <div className="doctors-header">
          <h2 className="doctors-title">Conheça Nossos Especialistas</h2>
          <Button variant="outline" style={{ borderColor: 'rgba(255,255,255,0.2)', color: '#fff' }} icon={<ArrowRight weight="bold" />}>
            Ver Todos os Especialistas
          </Button>
        </div>
        
        <div className="doctors-grid">
          {doctors.map((doctor) => (
            <div key={doctor.id} className="doctor-card">
              <div className="doctor-image-wrapper">
                <img src={doctor.image} alt={doctor.name} className="doctor-image" />
              </div>
              <div className="doctor-info">
                <h3 className="doctor-name">{doctor.name}</h3>
                <span className="doctor-specialty">{doctor.specialty}</span>
                <span className="doctor-exp">{doctor.exp}</span>
                <p className="doctor-desc">{doctor.desc}</p>
                <a href="#" className="doctor-link">
                  Saiba Mais <ArrowRight weight="bold" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Doctors;
