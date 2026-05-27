import React from 'react';

export const Conversao: React.FC = () => {
  return (
    <section className="section-padding conversion-section" id="conversao">
      <div className="conversion-bg-overlay"></div>
      <div className="container relative-z">
        <div className="conversion-content text-center reveal-on-scroll">
          <h2 className="conversion-title">VENHA DAR O PRIMEIRO PASSO NA VH FITNESS</h2>
          <p className="conversion-subtitle">Agende uma aula experimental gratuita no Guarujá. Venha conhecer nosso espaço, fazer um treino de verdade e entender por que tanta gente trocou a musculação pelo funcional.</p>
          
          <a 
            href="https://agendamento.nextfit.com.br/5171210c-d7b0-49ff-be04-3d97efe1a8e9?utm_source=ig&utm_medium=social&utm_content=link_in_bio" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-primary btn-lg btn-glow" 
            id="cta-nextfit-conversion"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon-whatsapp-btn" style={{ marginRight: '12px' }}>
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            AGENDAR MINHA AULA EXPERIMENTAL GRATUITA
          </a>
          
          <p className="phone-disclaimer">Ou tire suas dúvidas no WhatsApp: <a href="https://wa.me/5513981491430?text=Ol%C3%A1!%20Tenho%20uma%20d%C3%BAvida%20sobre%20a%20VH%20Fitness." target="_blank" rel="noopener noreferrer" className="phone-number" style={{ textDecoration: 'none' }}>(13) 98149-1430</a></p>
          
          <div className="conversion-totalpass">
            <span>Treine usando o seu benefício corporativo:</span>
            <a href="https://totalpass.com/br/academias/vh-fitness/" target="_blank" rel="noopener noreferrer">
              <img src="/assets/totalpass.png" alt="TotalPass Logo" className="totalpass-logo" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
