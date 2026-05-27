import React from 'react';

export const Experiencia: React.FC = () => {
  return (
    <section className="section-padding dark-section" id="experiencia">
      <div className="container-fluid no-padding">
        <div className="experience-headline text-center">
          <h2 className="section-title">A ENERGIA CERTA <span className="highlight-blue">MUDA TUDO</span></h2>
        </div>
        
        <div className="asymmetric-grid">
          {/* Bloco 1 - Grande */}
          <div className="grid-item grid-large reveal-on-scroll">
            <div className="grid-img-wrapper">
              <img src="/assets/image_copy.png" alt="Alunos em treino funcional com kettlebell e cordas" className="grid-img" />
              <div className="grid-overlay"></div>
            </div>
            <div className="grid-text-content">
              <span className="grid-tag font-headline">INTENSIDADE</span>
              <h3>Mais do que queimar calorias. É sobre criar um novo hábito que você curte.</h3>
            </div>
          </div>

          {/* Bloco 2 - Médio */}
          <div className="grid-item grid-medium reveal-on-scroll" data-delay="200">
            <div className="grid-img-wrapper">
              <img src="/assets/image_copy_2.png" alt="Alunos rindo e comemorando após treino na VH Fitness" className="grid-img" />
              <div className="grid-overlay"></div>
            </div>
            <div className="grid-text-content">
              <span className="grid-tag font-headline">PARCERIA</span>
              <h3>Você não precisa amar academia. Só precisa achar o treino e o lugar certo.</h3>
            </div>
          </div>

          {/* Bloco 3 - Citação em Branco */}
          <div className="grid-item grid-quote reveal-on-scroll" data-delay="300">
            <div className="quote-container">
              <span className="quote-mark">“</span>
              <blockquote>
                O treino funcional da VH Fitness é feito para quem busca fôlego, força e energia de verdade, sem a mesmice de sempre.
              </blockquote>
              <cite>— VH Fitness Guarujá</cite>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
