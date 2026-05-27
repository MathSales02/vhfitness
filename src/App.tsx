import React from 'react';
import { Navbar } from './sections/Navbar';
import { Hero } from './sections/Hero';
import { Problema } from './sections/Problema';
import { Diferenciais } from './sections/Diferenciais';
import { Experiencia } from './sections/Experiencia';
import { Depoimentos } from './sections/Depoimentos';
import { Conversao } from './sections/Conversao';
import { Localizacao } from './sections/Localizacao';
import { Footer } from './sections/Footer';
import { useIntersectionObserver } from './hooks/useIntersectionObserver';

const App: React.FC = () => {
  // Ativa o hook de revelação de elementos no scroll
  useIntersectionObserver();

  return (
    <>
      {/* Efeitos de Glow no Background */}
      <div className="ambient-glow-1"></div>
      <div className="ambient-glow-2"></div>
      
      {/* Layout Completo */}
      <Navbar />
      <main>
        <Hero />
        <Problema />
        <Diferenciais />
        <Experiencia />
        <Depoimentos />
        <Conversao />
        <Localizacao />
      </main>
      <Footer />
    </>
  );
};

export default App;
