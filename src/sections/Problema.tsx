import React from 'react';

export const Problema: React.FC = () => {
  return (
    <section className="section-padding dark-section" id="problema">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">POR QUE AS ACADEMIAS TRADICIONAIS <span className="highlight-blue">TE FAZEM DESISTIR</span>?</h2>
          <p className="section-subtitle">As academias foram feitas para vender planos anuais, não para acolher pessoas.</p>
        </div>
        
        <div className="problem-grid">
          {/* Card 1 */}
          <div className="problem-card reveal-on-scroll">
            <div className="problem-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="8" y1="12" x2="16" y2="12"/>
              </svg>
            </div>
            <h3>Fila nos Aparelhos</h3>
            <p>Você vai treinar no horário de pico e passa mais tempo esperando para revezar uma máquina do que se exercitando.</p>
          </div>
          
          {/* Card 2 */}
          <div className="problem-card reveal-on-scroll" data-delay="200">
            <div className="problem-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
              </svg>
            </div>
            <h3>Tédio e Mesmice</h3>
            <p>A mesma ficha de papel por três meses seguidos. Fazer musculação olhando pro teto é o caminho mais rápido para você desanimar.</p>
          </div>
          
          {/* Card 3 */}
          <div className="problem-card reveal-on-scroll" data-delay="300">
            <div className="problem-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 9.9-1"/>
              </svg>
            </div>
            <h3>Clima Desconfortável</h3>
            <p>Aquele ambiente de desfile de espelhos onde você se sente deslocado, ninguém fala com você e você vira só mais um número.</p>
          </div>

          {/* Card 4 */}
          <div className="problem-card reveal-on-scroll" data-delay="400">
            <div className="problem-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
            </div>
            <h3>Você Fica Abandonado</h3>
            <p>Professores ocupados demais conversando ou olhando o celular, sem te dar a orientação que você precisa para treinar seguro.</p>
          </div>
        </div>

        <div className="problem-footer text-center reveal-on-scroll">
          <p className="highlighted-quote">“Criamos a VH Fitness para ser o oposto de tudo isso.”</p>
        </div>
      </div>
    </section>
  );
};
