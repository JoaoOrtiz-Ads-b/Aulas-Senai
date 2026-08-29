import React from 'react';
import Header from './components/layout/Header';
import Hero from './components/sections/Hero';
import HowItWorks from './components/sections/HowItWorks';
import Services from './components/sections/Services';
import Doctors from './components/sections/Doctors';
import Footer from './components/layout/Footer';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Services />
        <Doctors />
      </main>
      <Footer />
    </>
  )
}

export default App;
