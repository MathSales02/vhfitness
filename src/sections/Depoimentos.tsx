import React, { useState, useEffect, useRef } from 'react';

interface Testimonial {
  rating: number;
  text: string;
  author: string;
  city: string;
}

const testimonialsData: Testimonial[] = [
  {
    rating: 5,
    text: "Eu vivia me matriculando em academia tradicional, ia por um mês e sumia. Achava chato demais ficar repetindo ficha e revezando máquina. Na VH Fitness o treino muda todo dia, o clima é muito parceiro e eu finalmente consegui manter a constância.",
    author: "Mariana Costa",
    city: "Guarujá-SP"
  },
  {
    rating: 5,
    text: "O que eu mais curto é que os professores estão sempre do seu lado orientando. Eu tinha muita dor na lombar e eles adaptaram os exercícios para mim. Hoje treino pesado e sem dor nenhuma. Mudou minha disposição pro surf e pro dia a dia.",
    author: "Rodrigo Almeida",
    city: "Guarujá-SP"
  },
  {
    rating: 5,
    text: "A energia da aula em grupo é sensacional. O pessoal se ajuda, dá risada e se incentiva o tempo todo. A hora passa voando de verdade e eu saio do treino cansada, mas com as energias renovadas.",
    author: "Beatriz Ramos",
    city: "Guarujá-SP"
  }
];

export const Depoimentos: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const autoplayTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const goToSlide = (index: number) => {
    let nextIndex = index;
    if (index < 0) {
      nextIndex = testimonialsData.length - 1;
    } else if (index >= testimonialsData.length) {
      nextIndex = 0;
    }
    setCurrentIndex(nextIndex);
  };

  const nextSlide = () => {
    goToSlide(currentIndex + 1);
  };

  const prevSlide = () => {
    goToSlide(currentIndex - 1);
  };

  const startAutoplay = () => {
    stopAutoplay();
    autoplayTimer.current = setInterval(nextSlide, 7000);
  };

  const stopAutoplay = () => {
    if (autoplayTimer.current) {
      clearInterval(autoplayTimer.current);
    }
  };

  useEffect(() => {
    startAutoplay();
    return () => stopAutoplay();
  }, [currentIndex]);

  const handleDotClick = (index: number) => {
    goToSlide(index);
  };

  return (
    <section className="section-padding dark-section" id="depoimentos">
      <div className="container">
        <div className="section-header text-center">
          <div className="section-tag">RESULTADOS QUE FALAM</div>
          <h2 className="section-title">QUEM MUDOU, <span className="highlight-blue">RECOMENDA</span></h2>
          <p className="section-subtitle">Conheça histórias de pessoas reais do Guarujá que reencontraram o prazer de se exercitar.</p>
        </div>

        <div className="testimonials-slider-container" onMouseEnter={stopAutoplay} onMouseLeave={startAutoplay}>
          <div 
            className="testimonials-track" 
            style={{ 
              width: `${testimonialsData.length * 100}%`,
              transform: `translateX(-${currentIndex * (100 / testimonialsData.length)}%)`
            }}
          >
            {testimonialsData.map((t, idx) => (
              <div className="testimonial-card" key={idx}>
                <div className="testimonial-rating">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="author-info">
                    <h4 className="author-name">{t.author}</h4>
                    <span className="author-city">{t.city}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Controles */}
          <div className="slider-controls">
            <button 
              className="slider-arrow slider-prev" 
              aria-label="Depoimento Anterior" 
              onClick={prevSlide}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
            </button>
            
            <div className="slider-dots">
              {testimonialsData.map((_, idx) => (
                <button
                  key={idx}
                  className={`slider-dot ${idx === currentIndex ? 'active' : ''}`}
                  aria-label={`Ir para depoimento ${idx + 1}`}
                  onClick={() => handleDotClick(idx)}
                />
              ))}
            </div>
            
            <button 
              className="slider-arrow slider-next" 
              aria-label="Próximo Depoimento" 
              onClick={nextSlide}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
