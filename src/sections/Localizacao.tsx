import React from 'react';

export const Localizacao: React.FC = () => {
  return (
    <section className="section-padding dark-section" id="localizacao">
      <div className="container">
        <div className="location-container">
          <div className="location-details reveal-on-scroll">
            <div className="section-tag">NOSSA BASE</div>
            <h2 className="section-title">TREINE NO <span className="highlight-blue">GUARUJÁ</span></h2>
            <p className="location-address">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" className="location-pin-icon" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              Av. Tancredo Neves, 1120 - Guarujá, SP
            </p>
            <p className="location-description">
              Nosso estúdio é amplo, ventilado e preparado para você treinar funcional com conforto. Ficamos em uma área de fácil acesso no Guarujá, com estacionamento tranquilo ao redor.
            </p>
            <a 
              href="https://maps.google.com/?q=Av.+Tancredo+Neves+1120,+Guaruj%C3%A1-SP" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-secondary btn-sm"
              id="btn-google-maps"
            >
              Como Chegar no Google Maps
            </a>
          </div>
          
          {/* Mapa Estilizado */}
          <div className="location-map reveal-on-scroll" data-delay="200">
            <div className="map-wrapper">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3645.7483863486337!2d-46.2625298!3d-23.9692942!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94d9b9f71c4c818b%3A0xe506fb97fa529f79!2sAv.%20Tancredo%20Neves%2C%201120%20-%20Jardim%20Cachoeira%2C%20Guaruj%C3%A1%20-%20SP%2C%2011432-010!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa VH Fitness Guarujá"
              >
              </iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
