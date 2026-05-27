import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="hero-section" id="home">
      {/* Padrão geométrico de grid e efeitos de luzes locais no fundo */}
      <div className="hero-grid-pattern"></div>
      <div className="hero-glow-1"></div>
      <div className="hero-glow-2"></div>
      
      <div className="hero-left-column">
        <div className="hero-content">
          <div className="hero-tag animate-reveal" data-delay="100">GUARUJÁ - SP</div>
          <h1 className="hero-title animate-reveal" data-delay="300">
            A SOLUÇÃO PARA QUEM <br />
            <span className="highlight-blue">NÃO GOSTA DE ACADEMIA</span>.
          </h1>
          <p className="hero-subtitle animate-reveal" data-delay="500">
            Treinos de funcional dinâmicos que mudam todo dia, ambiente parceiro e sem julgamentos. No Guarujá, o lugar onde você finalmente vai ter constância.
          </p>
          
          <div className="hero-actions animate-reveal" data-delay="700">
            <a 
              href="https://agendamento.nextfit.com.br/5171210c-d7b0-49ff-be04-3d97efe1a8e9?utm_source=ig&utm_medium=social&utm_content=link_in_bio" 
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-glow" 
              id="hero-btn-experimental"
            >
              Agendar Aula Experimental
            </a>
            <a 
              href="https://wa.me/5513981491430?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20minha%20aula%20experimental%20gratuita%20na%20VH%20Fitness." 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-secondary" 
              id="hero-btn-whatsapp"
            >
              <svg className="icon-whatsapp" viewBox="0 0 24 24" fill="currentColor">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.968C16.792 1.97 14.33 1.93 12.012 1.93c-5.441 0-9.87 4.37-9.874 9.799-.001 1.745.485 3.449 1.408 4.904l-.99 3.614 3.701-.969zM17.13 14.1c-.28-.14-1.657-.82-1.914-.913-.257-.093-.443-.14-.63.14-.186.28-.72.913-.88 1.097-.16.186-.32.21-.6.07-1.127-.564-1.956-1.03-2.73-2.355-.203-.347.203-.323.582-1.083.08-.163.04-.3-.02-.44-.06-.14-.56-1.347-.767-1.85-.203-.487-.41-.42-.6-.42h-.513c-.186 0-.49.07-.747.347-.257.28-1.028 1.003-1.028 2.447 0 1.443 1.05 2.84 1.196 3.03.147.186 2.067 3.15 5.007 4.42.7.303 1.247.484 1.674.62.703.224 1.344.193 1.85.117.564-.083 1.658-.677 1.89-1.333.233-.657.233-1.22.163-1.337-.07-.116-.257-.186-.537-.326z"/>
              </svg>
              Falar no WhatsApp
            </a>
          </div>
          
          <div className="hero-totalpass animate-reveal" data-delay="850">
            <span>Aceitamos convênio corporativo:</span>
            <a href="https://totalpass.com/br/academias/vh-fitness/" target="_blank" rel="noopener noreferrer">
              <img src="/assets/totalpass.png" alt="TotalPass Logo" className="totalpass-logo" />
            </a>
          </div>
        </div>
      </div>

      <div className="hero-right-column animate-reveal" data-delay="600">
        <div className="hero-image-wrapper">
          <div className="hero-image-border"></div>
          <img 
            src="/assets/image.png" 
            alt="Grupo de alunos no estúdio real da VH Fitness" 
            className="hero-split-image"
          />
          <div className="hero-image-overlay"></div>
          
          <div className="hero-floating-card card-1">
            <span className="card-emoji">🔥</span>
            <div className="card-info">
              <span className="card-num">+500</span>
              <span className="card-lbl">Vidas Transformadas</span>
            </div>
          </div>

          <div className="hero-floating-card card-2">
            <span className="card-emoji">⚡</span>
            <div className="card-info">
              <span className="card-title-small">Sem Monotonia</span>
              <span className="card-lbl">Treinos Dinâmicos Diários</span>
            </div>
          </div>

          <div className="hero-floating-card card-3">
            <span className="card-emoji">🤝</span>
            <div className="card-info">
              <span className="card-title-small">100% Parceiro</span>
              <span className="card-lbl">Zero Julgamentos</span>
            </div>
          </div>
        </div>
      </div>
      
      <div 
        className="scroll-indicator animate-reveal" 
        data-delay="950"
        onClick={(e) => {
          e.preventDefault();
          const probSection = document.getElementById('problema');
          if (probSection) {
            probSection.scrollIntoView({ behavior: 'smooth' });
          }
        }}
      >
        <span className="scroll-text">Explore a mudança</span>
        <span className="scroll-arrow"></span>
      </div>
    </section>
  );
};
